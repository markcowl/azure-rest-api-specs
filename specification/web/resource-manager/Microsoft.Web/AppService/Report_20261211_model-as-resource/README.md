# model-as-resource details

- Spec: `specification/web/resource-manager/Microsoft.Web/AppService`
- Source commit: `9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f`
- Status: `succeeded-findings`
- Rule: `@azure-tools/typespec-azure-resource-manager/model-as-resource`
- Operation correlation: `semantic-operation-identity`
- [Aggregate report](../../../../../../documentation/typespec-arm-resource-data/Report_20261211_model-as-resource/README.md)
- [Machine-readable diagnostics](diagnostics.json)

## Findings

### MAR-12743A34701888CD

**Operation:** [`Microsoft.Web.AppServiceEnvironmentResources.getPrivateLinkResources`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/AppServiceEnvironmentResource.tsp#L279)  
**Location:** [`specification/web/resource-manager/Microsoft.Web/AppService/AppServiceEnvironmentResource.tsp:279:3`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/AppServiceEnvironmentResource.tsp#L279)  
**HTTP:** `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Web/hostingEnvironments/{name}/privateLinkResources`  
**Diagnostic (warning, model-as-resource):** This GET operation looks like a resource operation. Use @armResourceList or the corresponding standard ARM resource operation template instead of an action or unregistered operation.  
**Correlation:** `matched`  
**Recommendation (correct-resource-operation-decorator):** Review whether this operation is intended to be a resource lifecycle or list operation. If so, use `@armResourceList` with the exact appropriate registered resource model, or use a matching standard ARM resource operation template. If it is genuinely an action, preserve its current route and HTTP verb and review whether the inferred resource shape is intentional; changing the verb is not an automatic fix. The suggested remediation has not been validated.

**Evidence:**

- The semantic operation resolves to `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Web/hostingEnvironments/{name}/privateLinkResources`.
- The rule classified this operation as resource-shaped using decorators and parameter metadata. This is not proof of intended scope; classification requires review.
- The diagnostic reports HTTP verb `GET`.
- The rule recommends `@armResourceList` from the matched route and response shape.
- 1 resolved resource record(s) contain the exact semantic operation.

**Correlated resource records and operations:**

- [`Microsoft.Web/hostingEnvironments`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/AppServiceEnvironmentResource.tsp#L13)
  - Scope: resource group scope
  - Resource instance path: `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Web/hostingEnvironments/{name}`
  - Operations:
    - [`changeVnet`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/AppServiceEnvironmentResource.tsp#L155) — `POST` (action)
    - [`createOrUpdate`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/AppServiceEnvironmentResource.tsp#L60) — `PUT` (createOrUpdate)
    - [`delete`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/AppServiceEnvironmentResource.tsp#L104) — `DELETE` (delete)
    - [`disableAllForHostingEnvironment`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/AppServiceEnvironmentResource.tsp#L458) — `POST` (action)
    - [`get`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/AppServiceEnvironmentResource.tsp#L51) — `GET` (read)
    - [`getDiagnosticsItem`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/AppServiceEnvironmentResource.tsp#L187) — `GET` (action)
    - [`getInboundNetworkDependenciesEndpoints`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/AppServiceEnvironmentResource.tsp#L206) — `GET` (action)
    - [`getOutboundNetworkDependenciesEndpoints`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/AppServiceEnvironmentResource.tsp#L259) — `GET` (action)
    - [`getPrivateLinkResources`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/AppServiceEnvironmentResource.tsp#L273) — `GET` (action)
    - [`list`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/AppServiceEnvironmentResource.tsp#L131) — `GET` (list)
    - [`listAppServicePlans`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/AppServiceEnvironmentResource.tsp#L317) — `GET` (action)
    - [`listByResourceGroup`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/AppServiceEnvironmentResource.tsp#L121) — `GET` (list)
    - [`listCapacities`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/AppServiceEnvironmentResource.tsp#L141) — `GET` (action)
    - [`listDiagnostics`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/AppServiceEnvironmentResource.tsp#L174) — `GET` (action)
    - [`listHistoryForHostingEnvironment`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/AppServiceEnvironmentResource.tsp#L395) — `GET` (action)
    - [`listOperations`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/AppServiceEnvironmentResource.tsp#L246) — `GET` (action)
    - [`listRecommendedRulesForHostingEnvironment`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/AppServiceEnvironmentResource.tsp#L427) — `GET` (action)
    - [`listUsages`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/AppServiceEnvironmentResource.tsp#L370) — `GET` (action)
    - [`listWebApps`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/AppServiceEnvironmentResource.tsp#L331) — `GET` (action)
    - [`reboot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/AppServiceEnvironmentResource.tsp#L286) — `POST` (action)
    - [`resetAllFiltersForHostingEnvironment`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/AppServiceEnvironmentResource.tsp#L483) — `POST` (action)
    - [`resume`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/AppServiceEnvironmentResource.tsp#L299) — `POST` (action)
    - [`suspend`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/AppServiceEnvironmentResource.tsp#L352) — `POST` (action)
    - [`testUpgradeAvailableNotification`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/AppServiceEnvironmentResource.tsp#L220) — `POST` (action)
    - [`update`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/AppServiceEnvironmentResource.tsp#L83) — `PATCH` (update)
    - [`upgrade`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/AppServiceEnvironmentResource.tsp#L234) — `POST` (action)

### MAR-E467584B83F382A9

**Operation:** [`Microsoft.Web.AppServiceEnvironmentResources.listAppServicePlans`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/AppServiceEnvironmentResource.tsp#L324)  
**Location:** [`specification/web/resource-manager/Microsoft.Web/AppService/AppServiceEnvironmentResource.tsp:324:3`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/AppServiceEnvironmentResource.tsp#L324)  
**HTTP:** `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Web/hostingEnvironments/{name}/serverfarms`  
**Diagnostic (warning, model-as-resource):** This GET operation looks like a resource operation. Use @armResourceList or the corresponding standard ARM resource operation template instead of an action or unregistered operation.  
**Correlation:** `matched`  
**Recommendation (correct-resource-operation-decorator):** Review whether this operation is intended to be a resource lifecycle or list operation. If so, use `@armResourceList` with the exact appropriate registered resource model, or use a matching standard ARM resource operation template. If it is genuinely an action, preserve its current route and HTTP verb and review whether the inferred resource shape is intentional; changing the verb is not an automatic fix. The suggested remediation has not been validated.

**Evidence:**

- The semantic operation resolves to `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Web/hostingEnvironments/{name}/serverfarms`.
- The rule classified this operation as resource-shaped using decorators and parameter metadata. This is not proof of intended scope; classification requires review.
- The diagnostic reports HTTP verb `GET`.
- The rule recommends `@armResourceList` from the matched route and response shape.
- 1 resolved resource record(s) contain the exact semantic operation.

**Correlated resource records and operations:**

- [`Microsoft.Web/hostingEnvironments`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/AppServiceEnvironmentResource.tsp#L13)
  - Scope: resource group scope
  - Resource instance path: `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Web/hostingEnvironments/{name}`
  - Operations:
    - [`changeVnet`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/AppServiceEnvironmentResource.tsp#L155) — `POST` (action)
    - [`createOrUpdate`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/AppServiceEnvironmentResource.tsp#L60) — `PUT` (createOrUpdate)
    - [`delete`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/AppServiceEnvironmentResource.tsp#L104) — `DELETE` (delete)
    - [`disableAllForHostingEnvironment`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/AppServiceEnvironmentResource.tsp#L458) — `POST` (action)
    - [`get`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/AppServiceEnvironmentResource.tsp#L51) — `GET` (read)
    - [`getDiagnosticsItem`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/AppServiceEnvironmentResource.tsp#L187) — `GET` (action)
    - [`getInboundNetworkDependenciesEndpoints`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/AppServiceEnvironmentResource.tsp#L206) — `GET` (action)
    - [`getOutboundNetworkDependenciesEndpoints`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/AppServiceEnvironmentResource.tsp#L259) — `GET` (action)
    - [`getPrivateLinkResources`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/AppServiceEnvironmentResource.tsp#L273) — `GET` (action)
    - [`list`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/AppServiceEnvironmentResource.tsp#L131) — `GET` (list)
    - [`listAppServicePlans`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/AppServiceEnvironmentResource.tsp#L317) — `GET` (action)
    - [`listByResourceGroup`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/AppServiceEnvironmentResource.tsp#L121) — `GET` (list)
    - [`listCapacities`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/AppServiceEnvironmentResource.tsp#L141) — `GET` (action)
    - [`listDiagnostics`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/AppServiceEnvironmentResource.tsp#L174) — `GET` (action)
    - [`listHistoryForHostingEnvironment`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/AppServiceEnvironmentResource.tsp#L395) — `GET` (action)
    - [`listOperations`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/AppServiceEnvironmentResource.tsp#L246) — `GET` (action)
    - [`listRecommendedRulesForHostingEnvironment`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/AppServiceEnvironmentResource.tsp#L427) — `GET` (action)
    - [`listUsages`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/AppServiceEnvironmentResource.tsp#L370) — `GET` (action)
    - [`listWebApps`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/AppServiceEnvironmentResource.tsp#L331) — `GET` (action)
    - [`reboot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/AppServiceEnvironmentResource.tsp#L286) — `POST` (action)
    - [`resetAllFiltersForHostingEnvironment`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/AppServiceEnvironmentResource.tsp#L483) — `POST` (action)
    - [`resume`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/AppServiceEnvironmentResource.tsp#L299) — `POST` (action)
    - [`suspend`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/AppServiceEnvironmentResource.tsp#L352) — `POST` (action)
    - [`testUpgradeAvailableNotification`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/AppServiceEnvironmentResource.tsp#L220) — `POST` (action)
    - [`update`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/AppServiceEnvironmentResource.tsp#L83) — `PATCH` (update)
    - [`upgrade`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/AppServiceEnvironmentResource.tsp#L234) — `POST` (action)

### MAR-FE21EEA1B82701A4

**Operation:** [`Microsoft.Web.AppServiceEnvironmentResources.listWebApps`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/AppServiceEnvironmentResource.tsp#L338)  
**Location:** [`specification/web/resource-manager/Microsoft.Web/AppService/AppServiceEnvironmentResource.tsp:338:3`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/AppServiceEnvironmentResource.tsp#L338)  
**HTTP:** `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Web/hostingEnvironments/{name}/sites`  
**Diagnostic (warning, model-as-resource):** This GET operation looks like a resource operation. Use @armResourceList or the corresponding standard ARM resource operation template instead of an action or unregistered operation.  
**Correlation:** `matched`  
**Recommendation (correct-resource-operation-decorator):** Review whether this operation is intended to be a resource lifecycle or list operation. If so, use `@armResourceList` with the exact appropriate registered resource model, or use a matching standard ARM resource operation template. If it is genuinely an action, preserve its current route and HTTP verb and review whether the inferred resource shape is intentional; changing the verb is not an automatic fix. The suggested remediation has not been validated.

**Evidence:**

- The semantic operation resolves to `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Web/hostingEnvironments/{name}/sites`.
- The rule classified this operation as resource-shaped using decorators and parameter metadata. This is not proof of intended scope; classification requires review.
- The diagnostic reports HTTP verb `GET`.
- The rule recommends `@armResourceList` from the matched route and response shape.
- 1 resolved resource record(s) contain the exact semantic operation.

**Correlated resource records and operations:**

- [`Microsoft.Web/hostingEnvironments`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/AppServiceEnvironmentResource.tsp#L13)
  - Scope: resource group scope
  - Resource instance path: `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Web/hostingEnvironments/{name}`
  - Operations:
    - [`changeVnet`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/AppServiceEnvironmentResource.tsp#L155) — `POST` (action)
    - [`createOrUpdate`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/AppServiceEnvironmentResource.tsp#L60) — `PUT` (createOrUpdate)
    - [`delete`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/AppServiceEnvironmentResource.tsp#L104) — `DELETE` (delete)
    - [`disableAllForHostingEnvironment`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/AppServiceEnvironmentResource.tsp#L458) — `POST` (action)
    - [`get`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/AppServiceEnvironmentResource.tsp#L51) — `GET` (read)
    - [`getDiagnosticsItem`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/AppServiceEnvironmentResource.tsp#L187) — `GET` (action)
    - [`getInboundNetworkDependenciesEndpoints`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/AppServiceEnvironmentResource.tsp#L206) — `GET` (action)
    - [`getOutboundNetworkDependenciesEndpoints`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/AppServiceEnvironmentResource.tsp#L259) — `GET` (action)
    - [`getPrivateLinkResources`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/AppServiceEnvironmentResource.tsp#L273) — `GET` (action)
    - [`list`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/AppServiceEnvironmentResource.tsp#L131) — `GET` (list)
    - [`listAppServicePlans`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/AppServiceEnvironmentResource.tsp#L317) — `GET` (action)
    - [`listByResourceGroup`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/AppServiceEnvironmentResource.tsp#L121) — `GET` (list)
    - [`listCapacities`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/AppServiceEnvironmentResource.tsp#L141) — `GET` (action)
    - [`listDiagnostics`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/AppServiceEnvironmentResource.tsp#L174) — `GET` (action)
    - [`listHistoryForHostingEnvironment`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/AppServiceEnvironmentResource.tsp#L395) — `GET` (action)
    - [`listOperations`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/AppServiceEnvironmentResource.tsp#L246) — `GET` (action)
    - [`listRecommendedRulesForHostingEnvironment`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/AppServiceEnvironmentResource.tsp#L427) — `GET` (action)
    - [`listUsages`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/AppServiceEnvironmentResource.tsp#L370) — `GET` (action)
    - [`listWebApps`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/AppServiceEnvironmentResource.tsp#L331) — `GET` (action)
    - [`reboot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/AppServiceEnvironmentResource.tsp#L286) — `POST` (action)
    - [`resetAllFiltersForHostingEnvironment`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/AppServiceEnvironmentResource.tsp#L483) — `POST` (action)
    - [`resume`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/AppServiceEnvironmentResource.tsp#L299) — `POST` (action)
    - [`suspend`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/AppServiceEnvironmentResource.tsp#L352) — `POST` (action)
    - [`testUpgradeAvailableNotification`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/AppServiceEnvironmentResource.tsp#L220) — `POST` (action)
    - [`update`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/AppServiceEnvironmentResource.tsp#L83) — `PATCH` (update)
    - [`upgrade`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/AppServiceEnvironmentResource.tsp#L234) — `POST` (action)

### MAR-80DDD21247C4B569

**Operation:** [`Microsoft.Web.AppServiceEnvironmentRecommendations.listHistoryForHostingEnvironment`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/AppServiceEnvironmentResource.tsp#L407)  
**Location:** [`specification/web/resource-manager/Microsoft.Web/AppService/AppServiceEnvironmentResource.tsp:407:3`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/AppServiceEnvironmentResource.tsp#L407)  
**HTTP:** `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Web/hostingEnvironments/{name}/recommendationHistory`  
**Diagnostic (warning, model-as-resource):** This GET operation looks like a resource operation. Use @armResourceList or the corresponding standard ARM resource operation template instead of an action or unregistered operation.  
**Correlation:** `matched`  
**Recommendation (correct-resource-operation-decorator):** Review whether this operation is intended to be a resource lifecycle or list operation. If so, use `@armResourceList` with the exact appropriate registered resource model, or use a matching standard ARM resource operation template. If it is genuinely an action, preserve its current route and HTTP verb and review whether the inferred resource shape is intentional; changing the verb is not an automatic fix. The suggested remediation has not been validated.

**Evidence:**

- The semantic operation resolves to `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Web/hostingEnvironments/{name}/recommendationHistory`.
- The rule classified this operation as resource-shaped using decorators and parameter metadata. This is not proof of intended scope; classification requires review.
- The diagnostic reports HTTP verb `GET`.
- The rule recommends `@armResourceList` from the matched route and response shape.
- 1 resolved resource record(s) contain the exact semantic operation.

**Correlated resource records and operations:**

- [`Microsoft.Web/hostingEnvironments`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/AppServiceEnvironmentResource.tsp#L13)
  - Scope: resource group scope
  - Resource instance path: `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Web/hostingEnvironments/{name}`
  - Operations:
    - [`changeVnet`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/AppServiceEnvironmentResource.tsp#L155) — `POST` (action)
    - [`createOrUpdate`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/AppServiceEnvironmentResource.tsp#L60) — `PUT` (createOrUpdate)
    - [`delete`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/AppServiceEnvironmentResource.tsp#L104) — `DELETE` (delete)
    - [`disableAllForHostingEnvironment`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/AppServiceEnvironmentResource.tsp#L458) — `POST` (action)
    - [`get`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/AppServiceEnvironmentResource.tsp#L51) — `GET` (read)
    - [`getDiagnosticsItem`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/AppServiceEnvironmentResource.tsp#L187) — `GET` (action)
    - [`getInboundNetworkDependenciesEndpoints`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/AppServiceEnvironmentResource.tsp#L206) — `GET` (action)
    - [`getOutboundNetworkDependenciesEndpoints`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/AppServiceEnvironmentResource.tsp#L259) — `GET` (action)
    - [`getPrivateLinkResources`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/AppServiceEnvironmentResource.tsp#L273) — `GET` (action)
    - [`list`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/AppServiceEnvironmentResource.tsp#L131) — `GET` (list)
    - [`listAppServicePlans`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/AppServiceEnvironmentResource.tsp#L317) — `GET` (action)
    - [`listByResourceGroup`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/AppServiceEnvironmentResource.tsp#L121) — `GET` (list)
    - [`listCapacities`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/AppServiceEnvironmentResource.tsp#L141) — `GET` (action)
    - [`listDiagnostics`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/AppServiceEnvironmentResource.tsp#L174) — `GET` (action)
    - [`listHistoryForHostingEnvironment`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/AppServiceEnvironmentResource.tsp#L395) — `GET` (action)
    - [`listOperations`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/AppServiceEnvironmentResource.tsp#L246) — `GET` (action)
    - [`listRecommendedRulesForHostingEnvironment`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/AppServiceEnvironmentResource.tsp#L427) — `GET` (action)
    - [`listUsages`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/AppServiceEnvironmentResource.tsp#L370) — `GET` (action)
    - [`listWebApps`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/AppServiceEnvironmentResource.tsp#L331) — `GET` (action)
    - [`reboot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/AppServiceEnvironmentResource.tsp#L286) — `POST` (action)
    - [`resetAllFiltersForHostingEnvironment`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/AppServiceEnvironmentResource.tsp#L483) — `POST` (action)
    - [`resume`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/AppServiceEnvironmentResource.tsp#L299) — `POST` (action)
    - [`suspend`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/AppServiceEnvironmentResource.tsp#L352) — `POST` (action)
    - [`testUpgradeAvailableNotification`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/AppServiceEnvironmentResource.tsp#L220) — `POST` (action)
    - [`update`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/AppServiceEnvironmentResource.tsp#L83) — `PATCH` (update)
    - [`upgrade`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/AppServiceEnvironmentResource.tsp#L234) — `POST` (action)

### MAR-DA8BABD01B784764

**Operation:** [`Microsoft.Web.AppServiceEnvironmentRecommendations.listRecommendedRulesForHostingEnvironment`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/AppServiceEnvironmentResource.tsp#L439)  
**Location:** [`specification/web/resource-manager/Microsoft.Web/AppService/AppServiceEnvironmentResource.tsp:439:3`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/AppServiceEnvironmentResource.tsp#L439)  
**HTTP:** `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Web/hostingEnvironments/{name}/recommendations`  
**Diagnostic (warning, model-as-resource):** This GET operation looks like a resource operation. Use @armResourceList or the corresponding standard ARM resource operation template instead of an action or unregistered operation.  
**Correlation:** `matched`  
**Recommendation (correct-resource-operation-decorator):** Review whether this operation is intended to be a resource lifecycle or list operation. If so, use `@armResourceList` with the exact appropriate registered resource model, or use a matching standard ARM resource operation template. If it is genuinely an action, preserve its current route and HTTP verb and review whether the inferred resource shape is intentional; changing the verb is not an automatic fix. The suggested remediation has not been validated.

**Evidence:**

- The semantic operation resolves to `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Web/hostingEnvironments/{name}/recommendations`.
- The rule classified this operation as resource-shaped using decorators and parameter metadata. This is not proof of intended scope; classification requires review.
- The diagnostic reports HTTP verb `GET`.
- The rule recommends `@armResourceList` from the matched route and response shape.
- 1 resolved resource record(s) contain the exact semantic operation.

**Correlated resource records and operations:**

- [`Microsoft.Web/hostingEnvironments`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/AppServiceEnvironmentResource.tsp#L13)
  - Scope: resource group scope
  - Resource instance path: `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Web/hostingEnvironments/{name}`
  - Operations:
    - [`changeVnet`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/AppServiceEnvironmentResource.tsp#L155) — `POST` (action)
    - [`createOrUpdate`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/AppServiceEnvironmentResource.tsp#L60) — `PUT` (createOrUpdate)
    - [`delete`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/AppServiceEnvironmentResource.tsp#L104) — `DELETE` (delete)
    - [`disableAllForHostingEnvironment`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/AppServiceEnvironmentResource.tsp#L458) — `POST` (action)
    - [`get`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/AppServiceEnvironmentResource.tsp#L51) — `GET` (read)
    - [`getDiagnosticsItem`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/AppServiceEnvironmentResource.tsp#L187) — `GET` (action)
    - [`getInboundNetworkDependenciesEndpoints`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/AppServiceEnvironmentResource.tsp#L206) — `GET` (action)
    - [`getOutboundNetworkDependenciesEndpoints`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/AppServiceEnvironmentResource.tsp#L259) — `GET` (action)
    - [`getPrivateLinkResources`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/AppServiceEnvironmentResource.tsp#L273) — `GET` (action)
    - [`list`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/AppServiceEnvironmentResource.tsp#L131) — `GET` (list)
    - [`listAppServicePlans`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/AppServiceEnvironmentResource.tsp#L317) — `GET` (action)
    - [`listByResourceGroup`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/AppServiceEnvironmentResource.tsp#L121) — `GET` (list)
    - [`listCapacities`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/AppServiceEnvironmentResource.tsp#L141) — `GET` (action)
    - [`listDiagnostics`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/AppServiceEnvironmentResource.tsp#L174) — `GET` (action)
    - [`listHistoryForHostingEnvironment`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/AppServiceEnvironmentResource.tsp#L395) — `GET` (action)
    - [`listOperations`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/AppServiceEnvironmentResource.tsp#L246) — `GET` (action)
    - [`listRecommendedRulesForHostingEnvironment`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/AppServiceEnvironmentResource.tsp#L427) — `GET` (action)
    - [`listUsages`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/AppServiceEnvironmentResource.tsp#L370) — `GET` (action)
    - [`listWebApps`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/AppServiceEnvironmentResource.tsp#L331) — `GET` (action)
    - [`reboot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/AppServiceEnvironmentResource.tsp#L286) — `POST` (action)
    - [`resetAllFiltersForHostingEnvironment`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/AppServiceEnvironmentResource.tsp#L483) — `POST` (action)
    - [`resume`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/AppServiceEnvironmentResource.tsp#L299) — `POST` (action)
    - [`suspend`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/AppServiceEnvironmentResource.tsp#L352) — `POST` (action)
    - [`testUpgradeAvailableNotification`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/AppServiceEnvironmentResource.tsp#L220) — `POST` (action)
    - [`update`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/AppServiceEnvironmentResource.tsp#L83) — `PATCH` (update)
    - [`upgrade`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/AppServiceEnvironmentResource.tsp#L234) — `POST` (action)

### MAR-71F9FC3A344FE7E7

**Operation:** [`Microsoft.Web.AppServicePlans.listHybridConnections`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/AppServicePlan.tsp#L214)  
**Location:** [`specification/web/resource-manager/Microsoft.Web/AppService/AppServicePlan.tsp:214:3`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/AppServicePlan.tsp#L214)  
**HTTP:** `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Web/serverfarms/{name}/hybridConnectionRelays`  
**Diagnostic (warning, model-as-resource):** This GET operation looks like a resource operation. Use @armResourceList or the corresponding standard ARM resource operation template instead of an action or unregistered operation.  
**Correlation:** `matched`  
**Recommendation (correct-resource-operation-decorator):** Review whether this operation is intended to be a resource lifecycle or list operation. If so, use `@armResourceList` with the exact appropriate registered resource model, or use a matching standard ARM resource operation template. If it is genuinely an action, preserve its current route and HTTP verb and review whether the inferred resource shape is intentional; changing the verb is not an automatic fix. The suggested remediation has not been validated.

**Evidence:**

- The semantic operation resolves to `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Web/serverfarms/{name}/hybridConnectionRelays`.
- The rule classified this operation as resource-shaped using decorators and parameter metadata. This is not proof of intended scope; classification requires review.
- The diagnostic reports HTTP verb `GET`.
- The rule recommends `@armResourceList` from the matched route and response shape.
- 1 resolved resource record(s) contain the exact semantic operation.

**Correlated resource records and operations:**

- [`Microsoft.Web/serverfarms`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/AppServicePlan.tsp#L15)
  - Scope: resource group scope
  - Resource instance path: `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Web/serverfarms/{name}`
  - Operations:
    - [`createOrUpdate`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/AppServicePlan.tsp#L123) — `PUT` (createOrUpdate)
    - [`delete`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/AppServicePlan.tsp#L160) — `DELETE` (delete)
    - [`get`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/AppServicePlan.tsp#L113) — `GET` (read)
    - [`getServerFarmInstanceDetails`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/AppServicePlan.tsp#L101) — `POST` (action)
    - [`getServerFarmRdpPassword`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/AppServicePlan.tsp#L70) — `POST` (action)
    - [`getServerFarmSkus`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/AppServicePlan.tsp#L300) — `GET` (action)
    - [`list`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/AppServicePlan.tsp#L176) — `GET` (list)
    - [`listByResourceGroup`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/AppServicePlan.tsp#L166) — `GET` (list)
    - [`listCapabilities`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/AppServicePlan.tsp#L194) — `GET` (action)
    - [`listHybridConnections`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/AppServicePlan.tsp#L207) — `GET` (action)
    - [`listUsages`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/AppServicePlan.tsp#L313) — `GET` (action)
    - [`listWebApps`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/AppServicePlan.tsp#L267) — `GET` (action)
    - [`rebootWorker`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/AppServicePlan.tsp#L334) — `POST` (action)
    - [`recycleManagedInstanceWorker`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/AppServicePlan.tsp#L82) — `POST` (action)
    - [`restartWebApps`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/AppServicePlan.tsp#L221) — `POST` (action)
    - [`startWebApps`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/AppServicePlan.tsp#L241) — `POST` (action)
    - [`stopWebApps`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/AppServicePlan.tsp#L254) — `POST` (action)
    - [`update`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/AppServicePlan.tsp#L140) — `PATCH` (update)

### MAR-0D1F1F6A33214097

**Operation:** [`Microsoft.Web.AppServicePlans.listWebApps`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/AppServicePlan.tsp#L274)  
**Location:** [`specification/web/resource-manager/Microsoft.Web/AppService/AppServicePlan.tsp:274:3`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/AppServicePlan.tsp#L274)  
**HTTP:** `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Web/serverfarms/{name}/sites`  
**Diagnostic (warning, model-as-resource):** This GET operation looks like a resource operation. Use @armResourceList or the corresponding standard ARM resource operation template instead of an action or unregistered operation.  
**Correlation:** `matched`  
**Recommendation (correct-resource-operation-decorator):** Review whether this operation is intended to be a resource lifecycle or list operation. If so, use `@armResourceList` with the exact appropriate registered resource model, or use a matching standard ARM resource operation template. If it is genuinely an action, preserve its current route and HTTP verb and review whether the inferred resource shape is intentional; changing the verb is not an automatic fix. The suggested remediation has not been validated.

**Evidence:**

- The semantic operation resolves to `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Web/serverfarms/{name}/sites`.
- The rule classified this operation as resource-shaped using decorators and parameter metadata. This is not proof of intended scope; classification requires review.
- The diagnostic reports HTTP verb `GET`.
- The rule recommends `@armResourceList` from the matched route and response shape.
- 1 resolved resource record(s) contain the exact semantic operation.

**Correlated resource records and operations:**

- [`Microsoft.Web/serverfarms`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/AppServicePlan.tsp#L15)
  - Scope: resource group scope
  - Resource instance path: `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Web/serverfarms/{name}`
  - Operations:
    - [`createOrUpdate`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/AppServicePlan.tsp#L123) — `PUT` (createOrUpdate)
    - [`delete`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/AppServicePlan.tsp#L160) — `DELETE` (delete)
    - [`get`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/AppServicePlan.tsp#L113) — `GET` (read)
    - [`getServerFarmInstanceDetails`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/AppServicePlan.tsp#L101) — `POST` (action)
    - [`getServerFarmRdpPassword`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/AppServicePlan.tsp#L70) — `POST` (action)
    - [`getServerFarmSkus`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/AppServicePlan.tsp#L300) — `GET` (action)
    - [`list`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/AppServicePlan.tsp#L176) — `GET` (list)
    - [`listByResourceGroup`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/AppServicePlan.tsp#L166) — `GET` (list)
    - [`listCapabilities`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/AppServicePlan.tsp#L194) — `GET` (action)
    - [`listHybridConnections`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/AppServicePlan.tsp#L207) — `GET` (action)
    - [`listUsages`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/AppServicePlan.tsp#L313) — `GET` (action)
    - [`listWebApps`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/AppServicePlan.tsp#L267) — `GET` (action)
    - [`rebootWorker`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/AppServicePlan.tsp#L334) — `POST` (action)
    - [`recycleManagedInstanceWorker`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/AppServicePlan.tsp#L82) — `POST` (action)
    - [`restartWebApps`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/AppServicePlan.tsp#L221) — `POST` (action)
    - [`startWebApps`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/AppServicePlan.tsp#L241) — `POST` (action)
    - [`stopWebApps`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/AppServicePlan.tsp#L254) — `POST` (action)
    - [`update`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/AppServicePlan.tsp#L140) — `PATCH` (update)

### MAR-2EA74CC0D274714E

**Operation:** [`Microsoft.Web.FunctionEnvelopes.createOrUpdateFunctionSecret`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/FunctionEnvelope.tsp#L207)  
**Location:** [`specification/web/resource-manager/Microsoft.Web/AppService/FunctionEnvelope.tsp:207:3`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/FunctionEnvelope.tsp#L207)  
**HTTP:** `PUT /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Web/sites/{name}/functions/{functionName}/keys/{keyName}`  
**Diagnostic (warning, model-as-resource):** This PUT operation looks like a resource operation. Use @armResourceCreateOrUpdate or the corresponding standard ARM resource operation template instead of an action or unregistered operation.  
**Correlation:** `matched`  
**Recommendation (correct-resource-operation-decorator):** Review whether this operation is intended to be a resource lifecycle or list operation. If so, use `@armResourceCreateOrUpdate` with the exact appropriate registered resource model, or use a matching standard ARM resource operation template. If it is genuinely an action, preserve its current route and HTTP verb and review whether the inferred resource shape is intentional; changing the verb is not an automatic fix. The suggested remediation has not been validated.

**Evidence:**

- The semantic operation resolves to `PUT /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Web/sites/{name}/functions/{functionName}/keys/{keyName}`.
- The rule classified this operation as resource-shaped using decorators and parameter metadata. This is not proof of intended scope; classification requires review.
- The diagnostic reports HTTP verb `PUT`.
- The rule recommends `@armResourceCreateOrUpdate` from the matched route and response shape.
- 1 resolved resource record(s) contain the exact semantic operation.

**Correlated resource records and operations:**

- [`Microsoft.Web/sites/functions`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/FunctionEnvelope.tsp#L14)
  - Scope: resource group scope
  - Resource instance path: `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Web/sites/{name}/functions/{functionName}`
  - Operations:
    - [`createFunction`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/FunctionEnvelope.tsp#L164) — `PUT` (createOrUpdate)
    - [`createOrUpdateFunctionSecret`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/FunctionEnvelope.tsp#L201) — `PUT` (action)
    - [`deleteFunction`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/FunctionEnvelope.tsp#L179) — `DELETE` (delete)
    - [`deleteFunctionSecret`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/FunctionEnvelope.tsp#L218) — `DELETE` (action)
    - [`getFunction`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/FunctionEnvelope.tsp#L154) — `GET` (read)
    - [`listFunctionKeys`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/FunctionEnvelope.tsp#L237) — `POST` (action)
    - [`listFunctions`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/FunctionEnvelope.tsp#L191) — `GET` (list)
    - [`listFunctionSecrets`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/FunctionEnvelope.tsp#L249) — `POST` (action)

### MAR-AD3BE36C4D4BA3B6

**Operation:** [`Microsoft.Web.FunctionEnvelopes.deleteFunctionSecret`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/FunctionEnvelope.tsp#L225)  
**Location:** [`specification/web/resource-manager/Microsoft.Web/AppService/FunctionEnvelope.tsp:225:3`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/FunctionEnvelope.tsp#L225)  
**HTTP:** `DELETE /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Web/sites/{name}/functions/{functionName}/keys/{keyName}`  
**Diagnostic (warning, model-as-resource):** This DELETE operation looks like a resource operation. Use @armResourceDelete or the corresponding standard ARM resource operation template instead of an action or unregistered operation.  
**Correlation:** `matched`  
**Recommendation (correct-resource-operation-decorator):** Review whether this operation is intended to be a resource lifecycle or list operation. If so, use `@armResourceDelete` with the exact appropriate registered resource model, or use a matching standard ARM resource operation template. If it is genuinely an action, preserve its current route and HTTP verb and review whether the inferred resource shape is intentional; changing the verb is not an automatic fix. The suggested remediation has not been validated.

**Evidence:**

- The semantic operation resolves to `DELETE /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Web/sites/{name}/functions/{functionName}/keys/{keyName}`.
- The rule classified this operation as resource-shaped using decorators and parameter metadata. This is not proof of intended scope; classification requires review.
- The diagnostic reports HTTP verb `DELETE`.
- The rule recommends `@armResourceDelete` from the matched route and response shape.
- 1 resolved resource record(s) contain the exact semantic operation.

**Correlated resource records and operations:**

- [`Microsoft.Web/sites/functions`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/FunctionEnvelope.tsp#L14)
  - Scope: resource group scope
  - Resource instance path: `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Web/sites/{name}/functions/{functionName}`
  - Operations:
    - [`createFunction`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/FunctionEnvelope.tsp#L164) — `PUT` (createOrUpdate)
    - [`createOrUpdateFunctionSecret`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/FunctionEnvelope.tsp#L201) — `PUT` (action)
    - [`deleteFunction`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/FunctionEnvelope.tsp#L179) — `DELETE` (delete)
    - [`deleteFunctionSecret`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/FunctionEnvelope.tsp#L218) — `DELETE` (action)
    - [`getFunction`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/FunctionEnvelope.tsp#L154) — `GET` (read)
    - [`listFunctionKeys`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/FunctionEnvelope.tsp#L237) — `POST` (action)
    - [`listFunctions`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/FunctionEnvelope.tsp#L191) — `GET` (list)
    - [`listFunctionSecrets`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/FunctionEnvelope.tsp#L249) — `POST` (action)

### MAR-CFE25A2ED4F4AF6C

**Operation:** [`Microsoft.Web.ProcessInfos.listInstanceProcessThreads`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/ProcessInfo.tsp#L128)  
**Location:** [`specification/web/resource-manager/Microsoft.Web/AppService/ProcessInfo.tsp:128:3`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/ProcessInfo.tsp#L128)  
**HTTP:** `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Web/sites/{name}/instances/{instanceId}/processes/{processId}/threads`  
**Diagnostic (warning, model-as-resource):** This GET operation looks like a resource operation. Use @armResourceList or the corresponding standard ARM resource operation template instead of an action or unregistered operation.  
**Correlation:** `matched`  
**Recommendation (correct-resource-operation-decorator):** Review whether this operation is intended to be a resource lifecycle or list operation. If so, use `@armResourceList` with the exact appropriate registered resource model, or use a matching standard ARM resource operation template. If it is genuinely an action, preserve its current route and HTTP verb and review whether the inferred resource shape is intentional; changing the verb is not an automatic fix. The suggested remediation has not been validated.

**Evidence:**

- The semantic operation resolves to `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Web/sites/{name}/instances/{instanceId}/processes/{processId}/threads`.
- The rule classified this operation as resource-shaped using decorators and parameter metadata. This is not proof of intended scope; classification requires review.
- The diagnostic reports HTTP verb `GET`.
- The rule recommends `@armResourceList` from the matched route and response shape.
- 1 resolved resource record(s) contain the exact semantic operation.

**Correlated resource records and operations:**

- [`Microsoft.Web/sites/instances/processes`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/ProcessInfo.tsp#L14)
  - Scope: resource group scope
  - Resource instance path: `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Web/sites/{name}/instances/{instanceId}/processes/{processId}`
  - Operations:
    - [`deleteInstanceProcess`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/ProcessInfo.tsp#L78) — `DELETE` (delete)
    - [`getInstanceProcess`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/ProcessInfo.tsp#L68) — `GET` (read)
    - [`getInstanceProcessDump`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/ProcessInfo.tsp#L100) — `GET` (action)
    - [`listInstanceProcesses`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/ProcessInfo.tsp#L90) — `GET` (list)
    - [`listInstanceProcessThreads`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/ProcessInfo.tsp#L121) — `GET` (action)

### MAR-CF8744CA28B5A1FC

**Operation:** [`Microsoft.Web.ProcessInfoOperationGroup.listProcessThreads`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/ProcessInfo.tsp#L223)  
**Location:** [`specification/web/resource-manager/Microsoft.Web/AppService/ProcessInfo.tsp:223:3`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/ProcessInfo.tsp#L223)  
**HTTP:** `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Web/sites/{name}/processes/{processId}/threads`  
**Diagnostic (warning, model-as-resource):** This GET operation looks like a resource operation. Use @armResourceList or the corresponding standard ARM resource operation template instead of an action or unregistered operation.  
**Correlation:** `matched`  
**Recommendation (correct-resource-operation-decorator):** Review whether this operation is intended to be a resource lifecycle or list operation. If so, use `@armResourceList` with the exact appropriate registered resource model, or use a matching standard ARM resource operation template. If it is genuinely an action, preserve its current route and HTTP verb and review whether the inferred resource shape is intentional; changing the verb is not an automatic fix. The suggested remediation has not been validated.

**Evidence:**

- The semantic operation resolves to `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Web/sites/{name}/processes/{processId}/threads`.
- The rule classified this operation as resource-shaped using decorators and parameter metadata. This is not proof of intended scope; classification requires review.
- The diagnostic reports HTTP verb `GET`.
- The rule recommends `@armResourceList` from the matched route and response shape.
- 1 resolved resource record(s) contain the exact semantic operation.

**Correlated resource records and operations:**

- [`Microsoft.Web/sites/processes`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/ProcessInfo.tsp#L14)
  - Scope: resource group scope
  - Resource instance path: `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Web/sites/{name}/processes/{processId}`
  - Operations:
    - [`deleteProcess`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/ProcessInfo.tsp#L173) — `DELETE` (delete)
    - [`getProcess`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/ProcessInfo.tsp#L163) — `GET` (read)
    - [`getProcessDump`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/ProcessInfo.tsp#L195) — `GET` (action)
    - [`listProcesses`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/ProcessInfo.tsp#L185) — `GET` (list)
    - [`listProcessThreads`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/ProcessInfo.tsp#L216) — `GET` (action)

### MAR-5BECB3F4D8E9E63B

**Operation:** [`Microsoft.Web.InstanceProcessSlotOperationGroup.listInstanceProcessThreadsSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/ProcessInfo.tsp#L331)  
**Location:** [`specification/web/resource-manager/Microsoft.Web/AppService/ProcessInfo.tsp:331:3`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/ProcessInfo.tsp#L331)  
**HTTP:** `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Web/sites/{name}/slots/{slot}/instances/{instanceId}/processes/{processId}/threads`  
**Diagnostic (warning, model-as-resource):** This GET operation looks like a resource operation. Use @armResourceList or the corresponding standard ARM resource operation template instead of an action or unregistered operation.  
**Correlation:** `matched`  
**Recommendation (correct-resource-operation-decorator):** Review whether this operation is intended to be a resource lifecycle or list operation. If so, use `@armResourceList` with the exact appropriate registered resource model, or use a matching standard ARM resource operation template. If it is genuinely an action, preserve its current route and HTTP verb and review whether the inferred resource shape is intentional; changing the verb is not an automatic fix. The suggested remediation has not been validated.

**Evidence:**

- The semantic operation resolves to `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Web/sites/{name}/slots/{slot}/instances/{instanceId}/processes/{processId}/threads`.
- The rule classified this operation as resource-shaped using decorators and parameter metadata. This is not proof of intended scope; classification requires review.
- The diagnostic reports HTTP verb `GET`.
- The rule recommends `@armResourceList` from the matched route and response shape.
- 1 resolved resource record(s) contain the exact semantic operation.

**Correlated resource records and operations:**

- [`Microsoft.Web/sites/slots/instances/processes`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/ProcessInfo.tsp#L14)
  - Scope: resource group scope
  - Resource instance path: `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Web/sites/{name}/slots/{slot}/instances/{instanceId}/processes/{processId}`
  - Operations:
    - [`deleteInstanceProcessSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/ProcessInfo.tsp#L280) — `DELETE` (delete)
    - [`getInstanceProcessDumpSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/ProcessInfo.tsp#L303) — `GET` (action)
    - [`getInstanceProcessSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/ProcessInfo.tsp#L270) — `GET` (read)
    - [`listInstanceProcessesSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/ProcessInfo.tsp#L292) — `GET` (list)
    - [`listInstanceProcessThreadsSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/ProcessInfo.tsp#L324) — `GET` (action)

### MAR-7E0AE1ECDE017F5F

**Operation:** [`Microsoft.Web.ProcessSlotOperationGroup.listProcessThreadsSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/ProcessInfo.tsp#L432)  
**Location:** [`specification/web/resource-manager/Microsoft.Web/AppService/ProcessInfo.tsp:432:3`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/ProcessInfo.tsp#L432)  
**HTTP:** `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Web/sites/{name}/slots/{slot}/processes/{processId}/threads`  
**Diagnostic (warning, model-as-resource):** This GET operation looks like a resource operation. Use @armResourceList or the corresponding standard ARM resource operation template instead of an action or unregistered operation.  
**Correlation:** `matched`  
**Recommendation (correct-resource-operation-decorator):** Review whether this operation is intended to be a resource lifecycle or list operation. If so, use `@armResourceList` with the exact appropriate registered resource model, or use a matching standard ARM resource operation template. If it is genuinely an action, preserve its current route and HTTP verb and review whether the inferred resource shape is intentional; changing the verb is not an automatic fix. The suggested remediation has not been validated.

**Evidence:**

- The semantic operation resolves to `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Web/sites/{name}/slots/{slot}/processes/{processId}/threads`.
- The rule classified this operation as resource-shaped using decorators and parameter metadata. This is not proof of intended scope; classification requires review.
- The diagnostic reports HTTP verb `GET`.
- The rule recommends `@armResourceList` from the matched route and response shape.
- 1 resolved resource record(s) contain the exact semantic operation.

**Correlated resource records and operations:**

- [`Microsoft.Web/sites/slots/processes`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/ProcessInfo.tsp#L14)
  - Scope: resource group scope
  - Resource instance path: `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Web/sites/{name}/slots/{slot}/processes/{processId}`
  - Operations:
    - [`deleteProcessSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/ProcessInfo.tsp#L382) — `DELETE` (delete)
    - [`getProcessDumpSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/ProcessInfo.tsp#L404) — `GET` (action)
    - [`getProcessSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/ProcessInfo.tsp#L372) — `GET` (read)
    - [`listProcessesSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/ProcessInfo.tsp#L394) — `GET` (list)
    - [`listProcessThreadsSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/ProcessInfo.tsp#L425) — `GET` (action)

### MAR-2C877AFB16163713

**Operation:** [`Microsoft.Web.listAseRegions`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/routes.tsp#L89)  
**Location:** [`specification/web/resource-manager/Microsoft.Web/AppService/routes.tsp:89:4`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/routes.tsp#L89)  
**HTTP:** `GET /subscriptions/{subscriptionId}/providers/Microsoft.Web/aseRegions`  
**Diagnostic (warning, model-as-resource):** This GET operation looks like a resource operation. Use @armResourceList or the corresponding standard ARM resource operation template instead of an action or unregistered operation.  
**Correlation:** `unmatched` - No resolved resource operation has the same semantic Operation target; route or name similarity was not used.  
**Recommendation (correct-resource-operation-decorator):** Review whether this operation is intended to be a resource lifecycle or list operation. If so, use `@armResourceList` with the exact appropriate registered resource model, or use a matching standard ARM resource operation template. If it is genuinely an action, preserve its current route and HTTP verb and review whether the inferred resource shape is intentional; changing the verb is not an automatic fix. The suggested remediation has not been validated.

**Evidence:**

- The semantic operation resolves to `GET /subscriptions/{subscriptionId}/providers/Microsoft.Web/aseRegions`.
- The rule classified this operation as resource-shaped using decorators and parameter metadata. This is not proof of intended scope; classification requires review.
- The diagnostic reports HTTP verb `GET`.
- The rule recommends `@armResourceList` from the matched route and response shape.
- No resource association was established from the same semantic operation; absence from the resolved inventory is not proof of provider scope.

**Correlated resource records and operations:**

- No resolved resource records matched.

### MAR-4F368DD62A5AD7C9

**Operation:** [`Microsoft.Web.listBillingMeters`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/routes.tsp#L108)  
**Location:** [`specification/web/resource-manager/Microsoft.Web/AppService/routes.tsp:108:4`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/routes.tsp#L108)  
**HTTP:** `GET /subscriptions/{subscriptionId}/providers/Microsoft.Web/billingMeters`  
**Diagnostic (warning, model-as-resource):** This GET operation looks like a resource operation. Use @armResourceList or the corresponding standard ARM resource operation template instead of an action or unregistered operation.  
**Correlation:** `unmatched` - No resolved resource operation has the same semantic Operation target; route or name similarity was not used.  
**Recommendation (correct-resource-operation-decorator):** Review whether this operation is intended to be a resource lifecycle or list operation. If so, use `@armResourceList` with the exact appropriate registered resource model, or use a matching standard ARM resource operation template. If it is genuinely an action, preserve its current route and HTTP verb and review whether the inferred resource shape is intentional; changing the verb is not an automatic fix. The suggested remediation has not been validated.

**Evidence:**

- The semantic operation resolves to `GET /subscriptions/{subscriptionId}/providers/Microsoft.Web/billingMeters`.
- The rule classified this operation as resource-shaped using decorators and parameter metadata. This is not proof of intended scope; classification requires review.
- The diagnostic reports HTTP verb `GET`.
- The rule recommends `@armResourceList` from the matched route and response shape.
- No resource association was established from the same semantic operation; absence from the resolved inventory is not proof of provider scope.

**Correlated resource records and operations:**

- No resolved resource records matched.

### MAR-26CE34ED8706BCE3

**Operation:** [`Microsoft.Web.listCustomHostNameSites`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/routes.tsp#L156)  
**Location:** [`specification/web/resource-manager/Microsoft.Web/AppService/routes.tsp:156:4`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/routes.tsp#L156)  
**HTTP:** `GET /subscriptions/{subscriptionId}/providers/Microsoft.Web/customhostnameSites`  
**Diagnostic (warning, model-as-resource):** This GET operation looks like a resource operation. Use @armResourceList or the corresponding standard ARM resource operation template instead of an action or unregistered operation.  
**Correlation:** `unmatched` - No resolved resource operation has the same semantic Operation target; route or name similarity was not used.  
**Recommendation (correct-resource-operation-decorator):** Review whether this operation is intended to be a resource lifecycle or list operation. If so, use `@armResourceList` with the exact appropriate registered resource model, or use a matching standard ARM resource operation template. If it is genuinely an action, preserve its current route and HTTP verb and review whether the inferred resource shape is intentional; changing the verb is not an automatic fix. The suggested remediation has not been validated.

**Evidence:**

- The semantic operation resolves to `GET /subscriptions/{subscriptionId}/providers/Microsoft.Web/customhostnameSites`.
- The rule classified this operation as resource-shaped using decorators and parameter metadata. This is not proof of intended scope; classification requires review.
- The diagnostic reports HTTP verb `GET`.
- The rule recommends `@armResourceList` from the matched route and response shape.
- No resource association was established from the same semantic operation; absence from the resolved inventory is not proof of provider scope.

**Correlated resource records and operations:**

- No resolved resource records matched.

### MAR-8B5637A9AD79D9A7

**Operation:** [`Microsoft.Web.listGeoRegions`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/routes.tsp#L180)  
**Location:** [`specification/web/resource-manager/Microsoft.Web/AppService/routes.tsp:180:4`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/routes.tsp#L180)  
**HTTP:** `GET /subscriptions/{subscriptionId}/providers/Microsoft.Web/geoRegions`  
**Diagnostic (warning, model-as-resource):** This GET operation looks like a resource operation. Use @armResourceList or the corresponding standard ARM resource operation template instead of an action or unregistered operation.  
**Correlation:** `unmatched` - No resolved resource operation has the same semantic Operation target; route or name similarity was not used.  
**Recommendation (correct-resource-operation-decorator):** Review whether this operation is intended to be a resource lifecycle or list operation. If so, use `@armResourceList` with the exact appropriate registered resource model, or use a matching standard ARM resource operation template. If it is genuinely an action, preserve its current route and HTTP verb and review whether the inferred resource shape is intentional; changing the verb is not an automatic fix. The suggested remediation has not been validated.

**Evidence:**

- The semantic operation resolves to `GET /subscriptions/{subscriptionId}/providers/Microsoft.Web/geoRegions`.
- The rule classified this operation as resource-shaped using decorators and parameter metadata. This is not proof of intended scope; classification requires review.
- The diagnostic reports HTTP verb `GET`.
- The rule recommends `@armResourceList` from the matched route and response shape.
- No resource association was established from the same semantic operation; absence from the resolved inventory is not proof of provider scope.

**Correlated resource records and operations:**

- No resolved resource records matched.

### MAR-E872F1A68E92CA72

**Operation:** [`Microsoft.Web.listPremierAddOnOffers`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/routes.tsp#L263)  
**Location:** [`specification/web/resource-manager/Microsoft.Web/AppService/routes.tsp:263:4`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/routes.tsp#L263)  
**HTTP:** `GET /subscriptions/{subscriptionId}/providers/Microsoft.Web/premieraddonoffers`  
**Diagnostic (warning, model-as-resource):** This GET operation looks like a resource operation. Use @armResourceList or the corresponding standard ARM resource operation template instead of an action or unregistered operation.  
**Correlation:** `unmatched` - No resolved resource operation has the same semantic Operation target; route or name similarity was not used.  
**Recommendation (correct-resource-operation-decorator):** Review whether this operation is intended to be a resource lifecycle or list operation. If so, use `@armResourceList` with the exact appropriate registered resource model, or use a matching standard ARM resource operation template. If it is genuinely an action, preserve its current route and HTTP verb and review whether the inferred resource shape is intentional; changing the verb is not an automatic fix. The suggested remediation has not been validated.

**Evidence:**

- The semantic operation resolves to `GET /subscriptions/{subscriptionId}/providers/Microsoft.Web/premieraddonoffers`.
- The rule classified this operation as resource-shaped using decorators and parameter metadata. This is not proof of intended scope; classification requires review.
- The diagnostic reports HTTP verb `GET`.
- The rule recommends `@armResourceList` from the matched route and response shape.
- No resource association was established from the same semantic operation; absence from the resolved inventory is not proof of provider scope.

**Correlated resource records and operations:**

- No resolved resource records matched.

### MAR-19026793E4A43AAC

**Operation:** [`Microsoft.Web.ProviderOperationGroup.getAvailableStacks`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/routes.tsp#L361)  
**Location:** [`specification/web/resource-manager/Microsoft.Web/AppService/routes.tsp:361:3`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/routes.tsp#L361)  
**HTTP:** `GET /providers/Microsoft.Web/availableStacks`  
**Diagnostic (warning, model-as-resource):** This GET operation looks like a resource operation. Use @armResourceList or the corresponding standard ARM resource operation template instead of an action or unregistered operation.  
**Correlation:** `unmatched` - No resolved resource operation has the same semantic Operation target; route or name similarity was not used.  
**Recommendation (correct-resource-operation-decorator):** Review whether this operation is intended to be a resource lifecycle or list operation. If so, use `@armResourceList` with the exact appropriate registered resource model, or use a matching standard ARM resource operation template. If it is genuinely an action, preserve its current route and HTTP verb and review whether the inferred resource shape is intentional; changing the verb is not an automatic fix. The suggested remediation has not been validated.

**Evidence:**

- The semantic operation resolves to `GET /providers/Microsoft.Web/availableStacks`.
- The rule classified this operation as resource-shaped using decorators and parameter metadata. This is not proof of intended scope; classification requires review.
- The diagnostic reports HTTP verb `GET`.
- The rule recommends `@armResourceList` from the matched route and response shape.
- No resource association was established from the same semantic operation; absence from the resolved inventory is not proof of provider scope.

**Correlated resource records and operations:**

- No resolved resource records matched.

### MAR-722A3F5BDA9DE02B

**Operation:** [`Microsoft.Web.ProviderOperationGroup.getFunctionAppStacks`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/routes.tsp#L379)  
**Location:** [`specification/web/resource-manager/Microsoft.Web/AppService/routes.tsp:379:3`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/routes.tsp#L379)  
**HTTP:** `GET /providers/Microsoft.Web/functionAppStacks`  
**Diagnostic (warning, model-as-resource):** This GET operation looks like a resource operation. Use @armResourceList or the corresponding standard ARM resource operation template instead of an action or unregistered operation.  
**Correlation:** `unmatched` - No resolved resource operation has the same semantic Operation target; route or name similarity was not used.  
**Recommendation (correct-resource-operation-decorator):** Review whether this operation is intended to be a resource lifecycle or list operation. If so, use `@armResourceList` with the exact appropriate registered resource model, or use a matching standard ARM resource operation template. If it is genuinely an action, preserve its current route and HTTP verb and review whether the inferred resource shape is intentional; changing the verb is not an automatic fix. The suggested remediation has not been validated.

**Evidence:**

- The semantic operation resolves to `GET /providers/Microsoft.Web/functionAppStacks`.
- The rule classified this operation as resource-shaped using decorators and parameter metadata. This is not proof of intended scope; classification requires review.
- The diagnostic reports HTTP verb `GET`.
- The rule recommends `@armResourceList` from the matched route and response shape.
- No resource association was established from the same semantic operation; absence from the resolved inventory is not proof of provider scope.

**Correlated resource records and operations:**

- No resolved resource records matched.

### MAR-382DBEAC799CD12E

**Operation:** [`Microsoft.Web.ProviderOperationGroup.getFunctionAppStacksForLocation`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/routes.tsp#L399)  
**Location:** [`specification/web/resource-manager/Microsoft.Web/AppService/routes.tsp:399:3`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/routes.tsp#L399)  
**HTTP:** `GET /providers/Microsoft.Web/locations/{location}/functionAppStacks`  
**Diagnostic (warning, model-as-resource):** This GET operation looks like a resource operation. Use @armResourceList or the corresponding standard ARM resource operation template instead of an action or unregistered operation.  
**Correlation:** `unmatched` - No resolved resource operation has the same semantic Operation target; route or name similarity was not used.  
**Recommendation (correct-resource-operation-decorator):** Review whether this operation is intended to be a resource lifecycle or list operation. If so, use `@armResourceList` with the exact appropriate registered resource model, or use a matching standard ARM resource operation template. If it is genuinely an action, preserve its current route and HTTP verb and review whether the inferred resource shape is intentional; changing the verb is not an automatic fix. The suggested remediation has not been validated.

**Evidence:**

- The semantic operation resolves to `GET /providers/Microsoft.Web/locations/{location}/functionAppStacks`.
- The rule classified this operation as resource-shaped using decorators and parameter metadata. This is not proof of intended scope; classification requires review.
- The diagnostic reports HTTP verb `GET`.
- The rule recommends `@armResourceList` from the matched route and response shape.
- No resource association was established from the same semantic operation; absence from the resolved inventory is not proof of provider scope.

**Correlated resource records and operations:**

- No resolved resource records matched.

### MAR-9D6000CD645B7766

**Operation:** [`Microsoft.Web.ProviderOperationGroup.getWebAppStacksForLocation`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/routes.tsp#L421)  
**Location:** [`specification/web/resource-manager/Microsoft.Web/AppService/routes.tsp:421:3`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/routes.tsp#L421)  
**HTTP:** `GET /providers/Microsoft.Web/locations/{location}/webAppStacks`  
**Diagnostic (warning, model-as-resource):** This GET operation looks like a resource operation. Use @armResourceList or the corresponding standard ARM resource operation template instead of an action or unregistered operation.  
**Correlation:** `unmatched` - No resolved resource operation has the same semantic Operation target; route or name similarity was not used.  
**Recommendation (correct-resource-operation-decorator):** Review whether this operation is intended to be a resource lifecycle or list operation. If so, use `@armResourceList` with the exact appropriate registered resource model, or use a matching standard ARM resource operation template. If it is genuinely an action, preserve its current route and HTTP verb and review whether the inferred resource shape is intentional; changing the verb is not an automatic fix. The suggested remediation has not been validated.

**Evidence:**

- The semantic operation resolves to `GET /providers/Microsoft.Web/locations/{location}/webAppStacks`.
- The rule classified this operation as resource-shaped using decorators and parameter metadata. This is not proof of intended scope; classification requires review.
- The diagnostic reports HTTP verb `GET`.
- The rule recommends `@armResourceList` from the matched route and response shape.
- No resource association was established from the same semantic operation; absence from the resolved inventory is not proof of provider scope.

**Correlated resource records and operations:**

- No resolved resource records matched.

### MAR-584430BBFB5D31EF

**Operation:** [`Microsoft.Web.ProviderOperationGroup.getWebAppStacks`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/routes.tsp#L443)  
**Location:** [`specification/web/resource-manager/Microsoft.Web/AppService/routes.tsp:443:3`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/routes.tsp#L443)  
**HTTP:** `GET /providers/Microsoft.Web/webAppStacks`  
**Diagnostic (warning, model-as-resource):** This GET operation looks like a resource operation. Use @armResourceList or the corresponding standard ARM resource operation template instead of an action or unregistered operation.  
**Correlation:** `unmatched` - No resolved resource operation has the same semantic Operation target; route or name similarity was not used.  
**Recommendation (correct-resource-operation-decorator):** Review whether this operation is intended to be a resource lifecycle or list operation. If so, use `@armResourceList` with the exact appropriate registered resource model, or use a matching standard ARM resource operation template. If it is genuinely an action, preserve its current route and HTTP verb and review whether the inferred resource shape is intentional; changing the verb is not an automatic fix. The suggested remediation has not been validated.

**Evidence:**

- The semantic operation resolves to `GET /providers/Microsoft.Web/webAppStacks`.
- The rule classified this operation as resource-shaped using decorators and parameter metadata. This is not proof of intended scope; classification requires review.
- The diagnostic reports HTTP verb `GET`.
- The rule recommends `@armResourceList` from the matched route and response shape.
- No resource association was established from the same semantic operation; absence from the resolved inventory is not proof of provider scope.

**Correlated resource records and operations:**

- No resolved resource records matched.

### MAR-BB4A38DEE25201BA

**Operation:** [`Microsoft.Web.ProviderOperationGroup.getAvailableStacksOnPrem`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/routes.tsp#L463)  
**Location:** [`specification/web/resource-manager/Microsoft.Web/AppService/routes.tsp:463:3`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/routes.tsp#L463)  
**HTTP:** `GET /subscriptions/{subscriptionId}/providers/Microsoft.Web/availableStacks`  
**Diagnostic (warning, model-as-resource):** This GET operation looks like a resource operation. Use @armResourceList or the corresponding standard ARM resource operation template instead of an action or unregistered operation.  
**Correlation:** `unmatched` - No resolved resource operation has the same semantic Operation target; route or name similarity was not used.  
**Recommendation (correct-resource-operation-decorator):** Review whether this operation is intended to be a resource lifecycle or list operation. If so, use `@armResourceList` with the exact appropriate registered resource model, or use a matching standard ARM resource operation template. If it is genuinely an action, preserve its current route and HTTP verb and review whether the inferred resource shape is intentional; changing the verb is not an automatic fix. The suggested remediation has not been validated.

**Evidence:**

- The semantic operation resolves to `GET /subscriptions/{subscriptionId}/providers/Microsoft.Web/availableStacks`.
- The rule classified this operation as resource-shaped using decorators and parameter metadata. This is not proof of intended scope; classification requires review.
- The diagnostic reports HTTP verb `GET`.
- The rule recommends `@armResourceList` from the matched route and response shape.
- No resource association was established from the same semantic operation; absence from the resolved inventory is not proof of provider scope.

**Correlated resource records and operations:**

- No resolved resource records matched.

### MAR-C0D5B10B41211FD4

**Operation:** [`Microsoft.Web.RecommendationsOperationGroup.list`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/routes.tsp#L487)  
**Location:** [`specification/web/resource-manager/Microsoft.Web/AppService/routes.tsp:487:3`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/routes.tsp#L487)  
**HTTP:** `GET /subscriptions/{subscriptionId}/providers/Microsoft.Web/recommendations`  
**Diagnostic (warning, model-as-resource):** This GET operation looks like a resource operation. Use @armResourceList or the corresponding standard ARM resource operation template instead of an action or unregistered operation.  
**Correlation:** `unmatched` - No resolved resource operation has the same semantic Operation target; route or name similarity was not used.  
**Recommendation (correct-resource-operation-decorator):** Review whether this operation is intended to be a resource lifecycle or list operation. If so, use `@armResourceList` with the exact appropriate registered resource model, or use a matching standard ARM resource operation template. If it is genuinely an action, preserve its current route and HTTP verb and review whether the inferred resource shape is intentional; changing the verb is not an automatic fix. The suggested remediation has not been validated.

**Evidence:**

- The semantic operation resolves to `GET /subscriptions/{subscriptionId}/providers/Microsoft.Web/recommendations`.
- The rule classified this operation as resource-shaped using decorators and parameter metadata. This is not proof of intended scope; classification requires review.
- The diagnostic reports HTTP verb `GET`.
- The rule recommends `@armResourceList` from the matched route and response shape.
- No resource association was established from the same semantic operation; absence from the resolved inventory is not proof of provider scope.

**Correlated resource records and operations:**

- No resolved resource records matched.

### MAR-15F98B0DE35715E5

**Operation:** [`Microsoft.Web.ResourceHealthMetadataNonResourceOperationGroup.list`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/routes.tsp#L550)  
**Location:** [`specification/web/resource-manager/Microsoft.Web/AppService/routes.tsp:550:3`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/routes.tsp#L550)  
**HTTP:** `GET /subscriptions/{subscriptionId}/providers/Microsoft.Web/resourceHealthMetadata`  
**Diagnostic (warning, model-as-resource):** This GET operation looks like a resource operation. Use @armResourceList or the corresponding standard ARM resource operation template instead of an action or unregistered operation.  
**Correlation:** `unmatched` - No resolved resource operation has the same semantic Operation target; route or name similarity was not used.  
**Recommendation (correct-resource-operation-decorator):** Review whether this operation is intended to be a resource lifecycle or list operation. If so, use `@armResourceList` with the exact appropriate registered resource model, or use a matching standard ARM resource operation template. If it is genuinely an action, preserve its current route and HTTP verb and review whether the inferred resource shape is intentional; changing the verb is not an automatic fix. The suggested remediation has not been validated.

**Evidence:**

- The semantic operation resolves to `GET /subscriptions/{subscriptionId}/providers/Microsoft.Web/resourceHealthMetadata`.
- The rule classified this operation as resource-shaped using decorators and parameter metadata. This is not proof of intended scope; classification requires review.
- The diagnostic reports HTTP verb `GET`.
- The rule recommends `@armResourceList` from the matched route and response shape.
- No resource association was established from the same semantic operation; absence from the resolved inventory is not proof of provider scope.

**Correlated resource records and operations:**

- No resolved resource records matched.

### MAR-9B7613AF0FA33446

**Operation:** [`Microsoft.Web.ResourceHealthMetadataNonResourceOperationGroup.listByResourceGroup`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/routes.tsp#L566)  
**Location:** [`specification/web/resource-manager/Microsoft.Web/AppService/routes.tsp:566:3`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/routes.tsp#L566)  
**HTTP:** `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Web/resourceHealthMetadata`  
**Diagnostic (warning, model-as-resource):** This GET operation looks like a resource operation. Use @armResourceList or the corresponding standard ARM resource operation template instead of an action or unregistered operation.  
**Correlation:** `unmatched` - No resolved resource operation has the same semantic Operation target; route or name similarity was not used.  
**Recommendation (correct-resource-operation-decorator):** Review whether this operation is intended to be a resource lifecycle or list operation. If so, use `@armResourceList` with the exact appropriate registered resource model, or use a matching standard ARM resource operation template. If it is genuinely an action, preserve its current route and HTTP verb and review whether the inferred resource shape is intentional; changing the verb is not an automatic fix. The suggested remediation has not been validated.

**Evidence:**

- The semantic operation resolves to `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Web/resourceHealthMetadata`.
- The rule classified this operation as resource-shaped using decorators and parameter metadata. This is not proof of intended scope; classification requires review.
- The diagnostic reports HTTP verb `GET`.
- The rule recommends `@armResourceList` from the matched route and response shape.
- No resource association was established from the same semantic operation; absence from the resolved inventory is not proof of provider scope.

**Correlated resource records and operations:**

- No resolved resource records matched.

### MAR-C6002B8B7510441D

**Operation:** [`Microsoft.Web.Sites.listNetworkSecurityPerimeterConfigurations`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L766)  
**Location:** [`specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp:766:3`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L766)  
**HTTP:** `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Web/sites/{name}/networkSecurityPerimeterConfigurations`  
**Diagnostic (warning, model-as-resource):** This GET operation looks like a resource operation. Use @armResourceList or the corresponding standard ARM resource operation template instead of an action or unregistered operation.  
**Correlation:** `matched`  
**Recommendation (correct-resource-operation-decorator):** Review whether this operation is intended to be a resource lifecycle or list operation. If so, use `@armResourceList` with the exact appropriate registered resource model, or use a matching standard ARM resource operation template. If it is genuinely an action, preserve its current route and HTTP verb and review whether the inferred resource shape is intentional; changing the verb is not an automatic fix. The suggested remediation has not been validated.

**Evidence:**

- The semantic operation resolves to `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Web/sites/{name}/networkSecurityPerimeterConfigurations`.
- The rule classified this operation as resource-shaped using decorators and parameter metadata. This is not proof of intended scope; classification requires review.
- The diagnostic reports HTTP verb `GET`.
- The rule recommends `@armResourceList` from the matched route and response shape.
- 1 resolved resource record(s) contain the exact semantic operation.

**Correlated resource records and operations:**

- [`Microsoft.Web/sites`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L14)
  - Scope: resource group scope
  - Resource instance path: `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Web/sites/{name}`
  - Operations:
    - [`analyzeCustomHostname`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L195) — `GET` (action)
    - [`analyzeCustomHostnameSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1678) — `GET` (action)
    - [`applySlotConfigToProduction`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L214) — `POST` (action)
    - [`applySlotConfigurationSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1698) — `POST` (action)
    - [`backup`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L228) — `POST` (action)
    - [`backupSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1712) — `POST` (action)
    - [`createOneDeployOperation`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L525) — `PUT` (action)
    - [`createOrUpdate`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L117) — `PUT` (createOrUpdate)
    - [`createOrUpdateHostSecret`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L589) — `PUT` (action)
    - [`createOrUpdateHostSecretSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2056) — `PUT` (action)
    - [`delete`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L153) — `DELETE` (delete)
    - [`deleteBackupConfiguration`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L336) — `DELETE` (action)
    - [`deleteBackupConfigurationSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1821) — `DELETE` (action)
    - [`deleteHostSecret`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L615) — `DELETE` (action)
    - [`deleteHostSecretSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2086) — `DELETE` (action)
    - [`deployWorkflowArtifacts`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1360) — `POST` (action)
    - [`deployWorkflowArtifactsSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2742) — `POST` (action)
    - [`disableAllForWebApp`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1448) — `POST` (action)
    - [`discoverBackup`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L500) — `POST` (action)
    - [`discoverBackupSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1995) — `POST` (action)
    - [`generateNewSitePublishingPassword`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L984) — `POST` (action)
    - [`generateNewSitePublishingPasswordSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2362) — `POST` (action)
    - [`get`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L107) — `GET` (read)
    - [`getAuthSettings`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L282) — `POST` (action)
    - [`getAuthSettingsSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1767) — `POST` (action)
    - [`getBackupConfiguration`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L351) — `POST` (action)
    - [`getBackupConfigurationSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1836) — `POST` (action)
    - [`getContainerLogsZip`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L479) — `POST` (action)
    - [`getContainerLogsZipSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1973) — `POST` (action)
    - [`getFunctionsAdminToken`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L540) — `GET` (action)
    - [`getFunctionsAdminTokenSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2007) — `GET` (action)
    - [`getNetworkSecurityPerimeterConfiguration`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L773) — `GET` (action)
    - [`getNetworkTraceOperation`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L797) — `GET` (action)
    - [`getNetworkTraceOperationSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2178) — `GET` (action)
    - [`getNetworkTraceOperationSlotV2`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2316) — `GET` (action)
    - [`getNetworkTraceOperationV2`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L936) — `GET` (action)
    - [`getNetworkTraces`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L917) — `GET` (action)
    - [`getNetworkTracesSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2298) — `GET` (action)
    - [`getNetworkTracesSlotV2`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2344) — `GET` (action)
    - [`getNetworkTracesV2`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L964) — `GET` (action)
    - [`getOneDeployStatus`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L512) — `GET` (action)
    - [`getPrivateLinkResources`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1048) — `GET` (action)
    - [`getPrivateLinkResourcesSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2426) — `GET` (action)
    - [`getSitePhpErrorLogFlag`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1021) — `GET` (action)
    - [`getSitePhpErrorLogFlagSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2399) — `GET` (action)
    - [`getWebSiteContainerLogs`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L458) — `POST` (action)
    - [`getWebSiteContainerLogsSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1951) — `POST` (action)
    - [`isCloneable`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L670) — `POST` (action)
    - [`isCloneableSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2141) — `POST` (action)
    - [`list`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L184) — `GET` (list)
    - [`listApplicationSettings`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L255) — `POST` (action)
    - [`listApplicationSettingsSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1740) — `POST` (action)
    - [`listAzureStorageAccounts`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L309) — `POST` (action)
    - [`listAzureStorageAccountsSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1794) — `POST` (action)
    - [`listByResourceGroup`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1661) — `GET` (list)
    - [`listConnectionStrings`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L378) — `POST` (action)
    - [`listConnectionStringsSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1863) — `POST` (action)
    - [`listHistoryForWebApp`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1390) — `GET` (action)
    - [`listHostKeys`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L553) — `POST` (action)
    - [`listHostKeysSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2020) — `POST` (action)
    - [`listHybridConnections`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L642) — `GET` (action)
    - [`listHybridConnectionsSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2113) — `GET` (action)
    - [`listMetadata`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L405) — `POST` (action)
    - [`listMetadataSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1890) — `POST` (action)
    - [`listNetworkSecurityPerimeterConfigurations`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L757) — `GET` (action)
    - [`listPerfMonCounters`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1000) — `GET` (action)
    - [`listPerfMonCountersSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2378) — `GET` (action)
    - [`listPremierAddOns`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1034) — `GET` (action)
    - [`listPremierAddOnsSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2412) — `GET` (action)
    - [`listPublishingCredentials`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L417) — `POST` (action)
    - [`listPublishingCredentialsSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1902) — `POST` (action)
    - [`listPublishingProfileXmlWithSecrets`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1061) — `POST` (action)
    - [`listPublishingProfileXmlWithSecretsSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2439) — `POST` (action)
    - [`listRecommendedRulesForWebApp`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1419) — `GET` (action)
    - [`listRelayServiceConnections`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L656) — `GET` (action)
    - [`listRelayServiceConnectionsSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2127) — `GET` (action)
    - [`listSiteBackups`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L682) — `POST` (action)
    - [`listSiteBackupsSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2153) — `POST` (action)
    - [`listSitePushSettings`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L446) — `POST` (action)
    - [`listSitePushSettingsSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1939) — `POST` (action)
    - [`listSlotDifferencesFromProduction`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1169) — `POST` (action)
    - [`listSlotDifferencesSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2551) — `POST` (action)
    - [`listSnapshots`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1198) — `GET` (action)
    - [`listSnapshotsFromDRSecondary`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1212) — `GET` (action)
    - [`listSnapshotsFromDRSecondarySlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2594) — `GET` (action)
    - [`listSnapshotsSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2580) — `GET` (action)
    - [`listSyncFunctionTriggers`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L695) — `POST` (action)
    - [`listSyncFunctionTriggersSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2166) — `POST` (action)
    - [`listSyncStatus`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L565) — `POST` (action)
    - [`listSyncStatusSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2032) — `POST` (action)
    - [`listUsages`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1339) — `GET` (action)
    - [`listUsagesSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2721) — `GET` (action)
    - [`listWorkflowsConnections`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1374) — `POST` (action)
    - [`listWorkflowsConnectionsSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2757) — `POST` (action)
    - [`migrateMySql`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L743) — `POST` (action)
    - [`migrateStorage`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L719) — `PUT` (action)
    - [`refreshSiteSilos`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/SiteSilo.tsp#L86) — `POST` (action)
    - [`regenerateAccessKey`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1482) — `POST` (action)
    - [`resetAllFiltersForWebApp`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1463) — `POST` (action)
    - [`resetProductionSlotConfig`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1082) — `POST` (action)
    - [`resetSlotConfigurationSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2460) — `POST` (action)
    - [`restart`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1096) — `POST` (action)
    - [`restartSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2474) — `POST` (action)
    - [`restoreFromBackupBlob`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1124) — `POST` (action)
    - [`restoreFromBackupBlobSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2503) — `POST` (action)
    - [`restoreFromDeletedApp`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1139) — `POST` (action)
    - [`restoreFromDeletedAppSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2519) — `POST` (action)
    - [`restoreSnapshot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1154) — `POST` (action)
    - [`restoreSnapshotSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2535) — `POST` (action)
    - [`start`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1227) — `POST` (action)
    - [`startNetworkTrace`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1241) — `POST` (action)
    - [`startNetworkTraceSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2623) — `POST` (action)
    - [`startSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2609) — `POST` (action)
    - [`startWebSiteNetworkTrace`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L825) — `POST` (action)
    - [`startWebSiteNetworkTraceOperation`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L860) — `POST` (action)
    - [`startWebSiteNetworkTraceOperationSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2241) — `POST` (action)
    - [`startWebSiteNetworkTraceSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2206) — `POST` (action)
    - [`stop`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1284) — `POST` (action)
    - [`stopNetworkTrace`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1298) — `POST` (action)
    - [`stopNetworkTraceSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2679) — `POST` (action)
    - [`stopSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2665) — `POST` (action)
    - [`stopWebSiteNetworkTrace`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L901) — `POST` (action)
    - [`stopWebSiteNetworkTraceSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2282) — `POST` (action)
    - [`swapSlotSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2564) — `POST` (action)
    - [`swapSlotWithProduction`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1182) — `POST` (action)
    - [`syncFunctions`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L577) — `POST` (action)
    - [`syncFunctionsSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2044) — `POST` (action)
    - [`syncFunctionTriggers`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1327) — `POST` (action)
    - [`syncFunctionTriggersSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2709) — `POST` (action)
    - [`syncRepository`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1313) — `POST` (action)
    - [`syncRepositorySlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2695) — `POST` (action)
    - [`update`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L134) — `PATCH` (update)
    - [`updateApplicationSettings`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L240) — `PUT` (action)
    - [`updateApplicationSettingsSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1725) — `PUT` (action)
    - [`updateAuthSettings`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L267) — `PUT` (action)
    - [`updateAuthSettingsSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1752) — `PUT` (action)
    - [`updateAzureStorageAccounts`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L294) — `PUT` (action)
    - [`updateAzureStorageAccountsSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1779) — `PUT` (action)
    - [`updateBackupConfiguration`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L321) — `PUT` (action)
    - [`updateBackupConfigurationSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1806) — `PUT` (action)
    - [`updateConnectionStrings`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L363) — `PUT` (action)
    - [`updateConnectionStringsSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1848) — `PUT` (action)
    - [`updateMachineKey`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L707) — `POST` (action)
    - [`updateMetadata`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L390) — `PUT` (action)
    - [`updateMetadataSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1875) — `PUT` (action)
    - [`updateSitePushSettings`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L431) — `PUT` (action)
    - [`updateSitePushSettingsSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1924) — `PUT` (action)
    - [`validate`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1494) — `POST` (action)

### MAR-9541AB3FA001BBA5

**Operation:** [`Microsoft.Web.Sites.getNetworkSecurityPerimeterConfiguration`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L783)  
**Location:** [`specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp:783:3`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L783)  
**HTTP:** `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Web/sites/{name}/networkSecurityPerimeterConfigurations/{networkSecurityPerimeterReference}`  
**Diagnostic (warning, model-as-resource):** This GET operation looks like a resource operation. Use @armResourceRead or the corresponding standard ARM resource operation template instead of an action or unregistered operation.  
**Correlation:** `matched`  
**Recommendation (correct-resource-operation-decorator):** Review whether this operation is intended to be a resource lifecycle or list operation. If so, use `@armResourceRead` with the exact appropriate registered resource model, or use a matching standard ARM resource operation template. If it is genuinely an action, preserve its current route and HTTP verb and review whether the inferred resource shape is intentional; changing the verb is not an automatic fix. The suggested remediation has not been validated.

**Evidence:**

- The semantic operation resolves to `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Web/sites/{name}/networkSecurityPerimeterConfigurations/{networkSecurityPerimeterReference}`.
- The rule classified this operation as resource-shaped using decorators and parameter metadata. This is not proof of intended scope; classification requires review.
- The diagnostic reports HTTP verb `GET`.
- The rule recommends `@armResourceRead` from the matched route and response shape.
- 1 resolved resource record(s) contain the exact semantic operation.

**Correlated resource records and operations:**

- [`Microsoft.Web/sites`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L14)
  - Scope: resource group scope
  - Resource instance path: `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Web/sites/{name}`
  - Operations:
    - [`analyzeCustomHostname`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L195) — `GET` (action)
    - [`analyzeCustomHostnameSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1678) — `GET` (action)
    - [`applySlotConfigToProduction`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L214) — `POST` (action)
    - [`applySlotConfigurationSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1698) — `POST` (action)
    - [`backup`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L228) — `POST` (action)
    - [`backupSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1712) — `POST` (action)
    - [`createOneDeployOperation`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L525) — `PUT` (action)
    - [`createOrUpdate`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L117) — `PUT` (createOrUpdate)
    - [`createOrUpdateHostSecret`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L589) — `PUT` (action)
    - [`createOrUpdateHostSecretSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2056) — `PUT` (action)
    - [`delete`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L153) — `DELETE` (delete)
    - [`deleteBackupConfiguration`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L336) — `DELETE` (action)
    - [`deleteBackupConfigurationSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1821) — `DELETE` (action)
    - [`deleteHostSecret`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L615) — `DELETE` (action)
    - [`deleteHostSecretSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2086) — `DELETE` (action)
    - [`deployWorkflowArtifacts`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1360) — `POST` (action)
    - [`deployWorkflowArtifactsSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2742) — `POST` (action)
    - [`disableAllForWebApp`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1448) — `POST` (action)
    - [`discoverBackup`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L500) — `POST` (action)
    - [`discoverBackupSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1995) — `POST` (action)
    - [`generateNewSitePublishingPassword`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L984) — `POST` (action)
    - [`generateNewSitePublishingPasswordSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2362) — `POST` (action)
    - [`get`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L107) — `GET` (read)
    - [`getAuthSettings`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L282) — `POST` (action)
    - [`getAuthSettingsSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1767) — `POST` (action)
    - [`getBackupConfiguration`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L351) — `POST` (action)
    - [`getBackupConfigurationSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1836) — `POST` (action)
    - [`getContainerLogsZip`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L479) — `POST` (action)
    - [`getContainerLogsZipSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1973) — `POST` (action)
    - [`getFunctionsAdminToken`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L540) — `GET` (action)
    - [`getFunctionsAdminTokenSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2007) — `GET` (action)
    - [`getNetworkSecurityPerimeterConfiguration`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L773) — `GET` (action)
    - [`getNetworkTraceOperation`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L797) — `GET` (action)
    - [`getNetworkTraceOperationSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2178) — `GET` (action)
    - [`getNetworkTraceOperationSlotV2`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2316) — `GET` (action)
    - [`getNetworkTraceOperationV2`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L936) — `GET` (action)
    - [`getNetworkTraces`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L917) — `GET` (action)
    - [`getNetworkTracesSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2298) — `GET` (action)
    - [`getNetworkTracesSlotV2`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2344) — `GET` (action)
    - [`getNetworkTracesV2`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L964) — `GET` (action)
    - [`getOneDeployStatus`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L512) — `GET` (action)
    - [`getPrivateLinkResources`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1048) — `GET` (action)
    - [`getPrivateLinkResourcesSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2426) — `GET` (action)
    - [`getSitePhpErrorLogFlag`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1021) — `GET` (action)
    - [`getSitePhpErrorLogFlagSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2399) — `GET` (action)
    - [`getWebSiteContainerLogs`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L458) — `POST` (action)
    - [`getWebSiteContainerLogsSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1951) — `POST` (action)
    - [`isCloneable`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L670) — `POST` (action)
    - [`isCloneableSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2141) — `POST` (action)
    - [`list`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L184) — `GET` (list)
    - [`listApplicationSettings`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L255) — `POST` (action)
    - [`listApplicationSettingsSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1740) — `POST` (action)
    - [`listAzureStorageAccounts`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L309) — `POST` (action)
    - [`listAzureStorageAccountsSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1794) — `POST` (action)
    - [`listByResourceGroup`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1661) — `GET` (list)
    - [`listConnectionStrings`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L378) — `POST` (action)
    - [`listConnectionStringsSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1863) — `POST` (action)
    - [`listHistoryForWebApp`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1390) — `GET` (action)
    - [`listHostKeys`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L553) — `POST` (action)
    - [`listHostKeysSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2020) — `POST` (action)
    - [`listHybridConnections`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L642) — `GET` (action)
    - [`listHybridConnectionsSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2113) — `GET` (action)
    - [`listMetadata`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L405) — `POST` (action)
    - [`listMetadataSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1890) — `POST` (action)
    - [`listNetworkSecurityPerimeterConfigurations`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L757) — `GET` (action)
    - [`listPerfMonCounters`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1000) — `GET` (action)
    - [`listPerfMonCountersSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2378) — `GET` (action)
    - [`listPremierAddOns`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1034) — `GET` (action)
    - [`listPremierAddOnsSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2412) — `GET` (action)
    - [`listPublishingCredentials`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L417) — `POST` (action)
    - [`listPublishingCredentialsSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1902) — `POST` (action)
    - [`listPublishingProfileXmlWithSecrets`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1061) — `POST` (action)
    - [`listPublishingProfileXmlWithSecretsSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2439) — `POST` (action)
    - [`listRecommendedRulesForWebApp`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1419) — `GET` (action)
    - [`listRelayServiceConnections`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L656) — `GET` (action)
    - [`listRelayServiceConnectionsSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2127) — `GET` (action)
    - [`listSiteBackups`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L682) — `POST` (action)
    - [`listSiteBackupsSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2153) — `POST` (action)
    - [`listSitePushSettings`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L446) — `POST` (action)
    - [`listSitePushSettingsSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1939) — `POST` (action)
    - [`listSlotDifferencesFromProduction`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1169) — `POST` (action)
    - [`listSlotDifferencesSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2551) — `POST` (action)
    - [`listSnapshots`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1198) — `GET` (action)
    - [`listSnapshotsFromDRSecondary`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1212) — `GET` (action)
    - [`listSnapshotsFromDRSecondarySlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2594) — `GET` (action)
    - [`listSnapshotsSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2580) — `GET` (action)
    - [`listSyncFunctionTriggers`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L695) — `POST` (action)
    - [`listSyncFunctionTriggersSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2166) — `POST` (action)
    - [`listSyncStatus`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L565) — `POST` (action)
    - [`listSyncStatusSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2032) — `POST` (action)
    - [`listUsages`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1339) — `GET` (action)
    - [`listUsagesSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2721) — `GET` (action)
    - [`listWorkflowsConnections`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1374) — `POST` (action)
    - [`listWorkflowsConnectionsSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2757) — `POST` (action)
    - [`migrateMySql`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L743) — `POST` (action)
    - [`migrateStorage`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L719) — `PUT` (action)
    - [`refreshSiteSilos`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/SiteSilo.tsp#L86) — `POST` (action)
    - [`regenerateAccessKey`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1482) — `POST` (action)
    - [`resetAllFiltersForWebApp`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1463) — `POST` (action)
    - [`resetProductionSlotConfig`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1082) — `POST` (action)
    - [`resetSlotConfigurationSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2460) — `POST` (action)
    - [`restart`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1096) — `POST` (action)
    - [`restartSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2474) — `POST` (action)
    - [`restoreFromBackupBlob`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1124) — `POST` (action)
    - [`restoreFromBackupBlobSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2503) — `POST` (action)
    - [`restoreFromDeletedApp`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1139) — `POST` (action)
    - [`restoreFromDeletedAppSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2519) — `POST` (action)
    - [`restoreSnapshot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1154) — `POST` (action)
    - [`restoreSnapshotSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2535) — `POST` (action)
    - [`start`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1227) — `POST` (action)
    - [`startNetworkTrace`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1241) — `POST` (action)
    - [`startNetworkTraceSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2623) — `POST` (action)
    - [`startSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2609) — `POST` (action)
    - [`startWebSiteNetworkTrace`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L825) — `POST` (action)
    - [`startWebSiteNetworkTraceOperation`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L860) — `POST` (action)
    - [`startWebSiteNetworkTraceOperationSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2241) — `POST` (action)
    - [`startWebSiteNetworkTraceSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2206) — `POST` (action)
    - [`stop`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1284) — `POST` (action)
    - [`stopNetworkTrace`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1298) — `POST` (action)
    - [`stopNetworkTraceSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2679) — `POST` (action)
    - [`stopSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2665) — `POST` (action)
    - [`stopWebSiteNetworkTrace`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L901) — `POST` (action)
    - [`stopWebSiteNetworkTraceSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2282) — `POST` (action)
    - [`swapSlotSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2564) — `POST` (action)
    - [`swapSlotWithProduction`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1182) — `POST` (action)
    - [`syncFunctions`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L577) — `POST` (action)
    - [`syncFunctionsSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2044) — `POST` (action)
    - [`syncFunctionTriggers`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1327) — `POST` (action)
    - [`syncFunctionTriggersSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2709) — `POST` (action)
    - [`syncRepository`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1313) — `POST` (action)
    - [`syncRepositorySlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2695) — `POST` (action)
    - [`update`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L134) — `PATCH` (update)
    - [`updateApplicationSettings`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L240) — `PUT` (action)
    - [`updateApplicationSettingsSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1725) — `PUT` (action)
    - [`updateAuthSettings`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L267) — `PUT` (action)
    - [`updateAuthSettingsSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1752) — `PUT` (action)
    - [`updateAzureStorageAccounts`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L294) — `PUT` (action)
    - [`updateAzureStorageAccountsSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1779) — `PUT` (action)
    - [`updateBackupConfiguration`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L321) — `PUT` (action)
    - [`updateBackupConfigurationSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1806) — `PUT` (action)
    - [`updateConnectionStrings`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L363) — `PUT` (action)
    - [`updateConnectionStringsSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1848) — `PUT` (action)
    - [`updateMachineKey`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L707) — `POST` (action)
    - [`updateMetadata`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L390) — `PUT` (action)
    - [`updateMetadataSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1875) — `PUT` (action)
    - [`updateSitePushSettings`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L431) — `PUT` (action)
    - [`updateSitePushSettingsSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1924) — `PUT` (action)
    - [`validate`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1494) — `POST` (action)

### MAR-FA92BBFC03DA7578

**Operation:** [`Microsoft.Web.Sites.getPrivateLinkResources`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1054)  
**Location:** [`specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp:1054:3`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1054)  
**HTTP:** `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Web/sites/{name}/privateLinkResources`  
**Diagnostic (warning, model-as-resource):** This GET operation looks like a resource operation. Use @armResourceList or the corresponding standard ARM resource operation template instead of an action or unregistered operation.  
**Correlation:** `matched`  
**Recommendation (correct-resource-operation-decorator):** Review whether this operation is intended to be a resource lifecycle or list operation. If so, use `@armResourceList` with the exact appropriate registered resource model, or use a matching standard ARM resource operation template. If it is genuinely an action, preserve its current route and HTTP verb and review whether the inferred resource shape is intentional; changing the verb is not an automatic fix. The suggested remediation has not been validated.

**Evidence:**

- The semantic operation resolves to `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Web/sites/{name}/privateLinkResources`.
- The rule classified this operation as resource-shaped using decorators and parameter metadata. This is not proof of intended scope; classification requires review.
- The diagnostic reports HTTP verb `GET`.
- The rule recommends `@armResourceList` from the matched route and response shape.
- 1 resolved resource record(s) contain the exact semantic operation.

**Correlated resource records and operations:**

- [`Microsoft.Web/sites`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L14)
  - Scope: resource group scope
  - Resource instance path: `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Web/sites/{name}`
  - Operations:
    - [`analyzeCustomHostname`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L195) — `GET` (action)
    - [`analyzeCustomHostnameSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1678) — `GET` (action)
    - [`applySlotConfigToProduction`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L214) — `POST` (action)
    - [`applySlotConfigurationSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1698) — `POST` (action)
    - [`backup`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L228) — `POST` (action)
    - [`backupSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1712) — `POST` (action)
    - [`createOneDeployOperation`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L525) — `PUT` (action)
    - [`createOrUpdate`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L117) — `PUT` (createOrUpdate)
    - [`createOrUpdateHostSecret`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L589) — `PUT` (action)
    - [`createOrUpdateHostSecretSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2056) — `PUT` (action)
    - [`delete`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L153) — `DELETE` (delete)
    - [`deleteBackupConfiguration`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L336) — `DELETE` (action)
    - [`deleteBackupConfigurationSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1821) — `DELETE` (action)
    - [`deleteHostSecret`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L615) — `DELETE` (action)
    - [`deleteHostSecretSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2086) — `DELETE` (action)
    - [`deployWorkflowArtifacts`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1360) — `POST` (action)
    - [`deployWorkflowArtifactsSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2742) — `POST` (action)
    - [`disableAllForWebApp`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1448) — `POST` (action)
    - [`discoverBackup`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L500) — `POST` (action)
    - [`discoverBackupSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1995) — `POST` (action)
    - [`generateNewSitePublishingPassword`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L984) — `POST` (action)
    - [`generateNewSitePublishingPasswordSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2362) — `POST` (action)
    - [`get`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L107) — `GET` (read)
    - [`getAuthSettings`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L282) — `POST` (action)
    - [`getAuthSettingsSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1767) — `POST` (action)
    - [`getBackupConfiguration`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L351) — `POST` (action)
    - [`getBackupConfigurationSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1836) — `POST` (action)
    - [`getContainerLogsZip`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L479) — `POST` (action)
    - [`getContainerLogsZipSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1973) — `POST` (action)
    - [`getFunctionsAdminToken`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L540) — `GET` (action)
    - [`getFunctionsAdminTokenSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2007) — `GET` (action)
    - [`getNetworkSecurityPerimeterConfiguration`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L773) — `GET` (action)
    - [`getNetworkTraceOperation`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L797) — `GET` (action)
    - [`getNetworkTraceOperationSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2178) — `GET` (action)
    - [`getNetworkTraceOperationSlotV2`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2316) — `GET` (action)
    - [`getNetworkTraceOperationV2`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L936) — `GET` (action)
    - [`getNetworkTraces`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L917) — `GET` (action)
    - [`getNetworkTracesSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2298) — `GET` (action)
    - [`getNetworkTracesSlotV2`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2344) — `GET` (action)
    - [`getNetworkTracesV2`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L964) — `GET` (action)
    - [`getOneDeployStatus`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L512) — `GET` (action)
    - [`getPrivateLinkResources`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1048) — `GET` (action)
    - [`getPrivateLinkResourcesSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2426) — `GET` (action)
    - [`getSitePhpErrorLogFlag`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1021) — `GET` (action)
    - [`getSitePhpErrorLogFlagSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2399) — `GET` (action)
    - [`getWebSiteContainerLogs`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L458) — `POST` (action)
    - [`getWebSiteContainerLogsSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1951) — `POST` (action)
    - [`isCloneable`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L670) — `POST` (action)
    - [`isCloneableSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2141) — `POST` (action)
    - [`list`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L184) — `GET` (list)
    - [`listApplicationSettings`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L255) — `POST` (action)
    - [`listApplicationSettingsSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1740) — `POST` (action)
    - [`listAzureStorageAccounts`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L309) — `POST` (action)
    - [`listAzureStorageAccountsSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1794) — `POST` (action)
    - [`listByResourceGroup`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1661) — `GET` (list)
    - [`listConnectionStrings`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L378) — `POST` (action)
    - [`listConnectionStringsSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1863) — `POST` (action)
    - [`listHistoryForWebApp`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1390) — `GET` (action)
    - [`listHostKeys`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L553) — `POST` (action)
    - [`listHostKeysSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2020) — `POST` (action)
    - [`listHybridConnections`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L642) — `GET` (action)
    - [`listHybridConnectionsSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2113) — `GET` (action)
    - [`listMetadata`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L405) — `POST` (action)
    - [`listMetadataSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1890) — `POST` (action)
    - [`listNetworkSecurityPerimeterConfigurations`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L757) — `GET` (action)
    - [`listPerfMonCounters`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1000) — `GET` (action)
    - [`listPerfMonCountersSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2378) — `GET` (action)
    - [`listPremierAddOns`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1034) — `GET` (action)
    - [`listPremierAddOnsSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2412) — `GET` (action)
    - [`listPublishingCredentials`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L417) — `POST` (action)
    - [`listPublishingCredentialsSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1902) — `POST` (action)
    - [`listPublishingProfileXmlWithSecrets`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1061) — `POST` (action)
    - [`listPublishingProfileXmlWithSecretsSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2439) — `POST` (action)
    - [`listRecommendedRulesForWebApp`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1419) — `GET` (action)
    - [`listRelayServiceConnections`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L656) — `GET` (action)
    - [`listRelayServiceConnectionsSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2127) — `GET` (action)
    - [`listSiteBackups`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L682) — `POST` (action)
    - [`listSiteBackupsSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2153) — `POST` (action)
    - [`listSitePushSettings`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L446) — `POST` (action)
    - [`listSitePushSettingsSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1939) — `POST` (action)
    - [`listSlotDifferencesFromProduction`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1169) — `POST` (action)
    - [`listSlotDifferencesSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2551) — `POST` (action)
    - [`listSnapshots`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1198) — `GET` (action)
    - [`listSnapshotsFromDRSecondary`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1212) — `GET` (action)
    - [`listSnapshotsFromDRSecondarySlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2594) — `GET` (action)
    - [`listSnapshotsSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2580) — `GET` (action)
    - [`listSyncFunctionTriggers`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L695) — `POST` (action)
    - [`listSyncFunctionTriggersSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2166) — `POST` (action)
    - [`listSyncStatus`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L565) — `POST` (action)
    - [`listSyncStatusSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2032) — `POST` (action)
    - [`listUsages`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1339) — `GET` (action)
    - [`listUsagesSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2721) — `GET` (action)
    - [`listWorkflowsConnections`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1374) — `POST` (action)
    - [`listWorkflowsConnectionsSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2757) — `POST` (action)
    - [`migrateMySql`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L743) — `POST` (action)
    - [`migrateStorage`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L719) — `PUT` (action)
    - [`refreshSiteSilos`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/SiteSilo.tsp#L86) — `POST` (action)
    - [`regenerateAccessKey`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1482) — `POST` (action)
    - [`resetAllFiltersForWebApp`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1463) — `POST` (action)
    - [`resetProductionSlotConfig`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1082) — `POST` (action)
    - [`resetSlotConfigurationSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2460) — `POST` (action)
    - [`restart`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1096) — `POST` (action)
    - [`restartSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2474) — `POST` (action)
    - [`restoreFromBackupBlob`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1124) — `POST` (action)
    - [`restoreFromBackupBlobSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2503) — `POST` (action)
    - [`restoreFromDeletedApp`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1139) — `POST` (action)
    - [`restoreFromDeletedAppSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2519) — `POST` (action)
    - [`restoreSnapshot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1154) — `POST` (action)
    - [`restoreSnapshotSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2535) — `POST` (action)
    - [`start`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1227) — `POST` (action)
    - [`startNetworkTrace`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1241) — `POST` (action)
    - [`startNetworkTraceSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2623) — `POST` (action)
    - [`startSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2609) — `POST` (action)
    - [`startWebSiteNetworkTrace`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L825) — `POST` (action)
    - [`startWebSiteNetworkTraceOperation`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L860) — `POST` (action)
    - [`startWebSiteNetworkTraceOperationSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2241) — `POST` (action)
    - [`startWebSiteNetworkTraceSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2206) — `POST` (action)
    - [`stop`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1284) — `POST` (action)
    - [`stopNetworkTrace`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1298) — `POST` (action)
    - [`stopNetworkTraceSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2679) — `POST` (action)
    - [`stopSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2665) — `POST` (action)
    - [`stopWebSiteNetworkTrace`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L901) — `POST` (action)
    - [`stopWebSiteNetworkTraceSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2282) — `POST` (action)
    - [`swapSlotSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2564) — `POST` (action)
    - [`swapSlotWithProduction`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1182) — `POST` (action)
    - [`syncFunctions`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L577) — `POST` (action)
    - [`syncFunctionsSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2044) — `POST` (action)
    - [`syncFunctionTriggers`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1327) — `POST` (action)
    - [`syncFunctionTriggersSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2709) — `POST` (action)
    - [`syncRepository`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1313) — `POST` (action)
    - [`syncRepositorySlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2695) — `POST` (action)
    - [`update`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L134) — `PATCH` (update)
    - [`updateApplicationSettings`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L240) — `PUT` (action)
    - [`updateApplicationSettingsSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1725) — `PUT` (action)
    - [`updateAuthSettings`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L267) — `PUT` (action)
    - [`updateAuthSettingsSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1752) — `PUT` (action)
    - [`updateAzureStorageAccounts`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L294) — `PUT` (action)
    - [`updateAzureStorageAccountsSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1779) — `PUT` (action)
    - [`updateBackupConfiguration`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L321) — `PUT` (action)
    - [`updateBackupConfigurationSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1806) — `PUT` (action)
    - [`updateConnectionStrings`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L363) — `PUT` (action)
    - [`updateConnectionStringsSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1848) — `PUT` (action)
    - [`updateMachineKey`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L707) — `POST` (action)
    - [`updateMetadata`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L390) — `PUT` (action)
    - [`updateMetadataSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1875) — `PUT` (action)
    - [`updateSitePushSettings`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L431) — `PUT` (action)
    - [`updateSitePushSettingsSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1924) — `PUT` (action)
    - [`validate`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1494) — `POST` (action)

### MAR-0F525B5232CC48EE

**Operation:** [`Microsoft.Web.Sites.listSnapshots`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1205)  
**Location:** [`specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp:1205:3`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1205)  
**HTTP:** `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Web/sites/{name}/snapshots`  
**Diagnostic (warning, model-as-resource):** This GET operation looks like a resource operation. Use @armResourceList or the corresponding standard ARM resource operation template instead of an action or unregistered operation.  
**Correlation:** `matched`  
**Recommendation (correct-resource-operation-decorator):** Review whether this operation is intended to be a resource lifecycle or list operation. If so, use `@armResourceList` with the exact appropriate registered resource model, or use a matching standard ARM resource operation template. If it is genuinely an action, preserve its current route and HTTP verb and review whether the inferred resource shape is intentional; changing the verb is not an automatic fix. The suggested remediation has not been validated.

**Evidence:**

- The semantic operation resolves to `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Web/sites/{name}/snapshots`.
- The rule classified this operation as resource-shaped using decorators and parameter metadata. This is not proof of intended scope; classification requires review.
- The diagnostic reports HTTP verb `GET`.
- The rule recommends `@armResourceList` from the matched route and response shape.
- 1 resolved resource record(s) contain the exact semantic operation.

**Correlated resource records and operations:**

- [`Microsoft.Web/sites`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L14)
  - Scope: resource group scope
  - Resource instance path: `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Web/sites/{name}`
  - Operations:
    - [`analyzeCustomHostname`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L195) — `GET` (action)
    - [`analyzeCustomHostnameSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1678) — `GET` (action)
    - [`applySlotConfigToProduction`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L214) — `POST` (action)
    - [`applySlotConfigurationSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1698) — `POST` (action)
    - [`backup`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L228) — `POST` (action)
    - [`backupSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1712) — `POST` (action)
    - [`createOneDeployOperation`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L525) — `PUT` (action)
    - [`createOrUpdate`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L117) — `PUT` (createOrUpdate)
    - [`createOrUpdateHostSecret`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L589) — `PUT` (action)
    - [`createOrUpdateHostSecretSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2056) — `PUT` (action)
    - [`delete`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L153) — `DELETE` (delete)
    - [`deleteBackupConfiguration`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L336) — `DELETE` (action)
    - [`deleteBackupConfigurationSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1821) — `DELETE` (action)
    - [`deleteHostSecret`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L615) — `DELETE` (action)
    - [`deleteHostSecretSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2086) — `DELETE` (action)
    - [`deployWorkflowArtifacts`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1360) — `POST` (action)
    - [`deployWorkflowArtifactsSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2742) — `POST` (action)
    - [`disableAllForWebApp`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1448) — `POST` (action)
    - [`discoverBackup`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L500) — `POST` (action)
    - [`discoverBackupSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1995) — `POST` (action)
    - [`generateNewSitePublishingPassword`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L984) — `POST` (action)
    - [`generateNewSitePublishingPasswordSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2362) — `POST` (action)
    - [`get`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L107) — `GET` (read)
    - [`getAuthSettings`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L282) — `POST` (action)
    - [`getAuthSettingsSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1767) — `POST` (action)
    - [`getBackupConfiguration`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L351) — `POST` (action)
    - [`getBackupConfigurationSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1836) — `POST` (action)
    - [`getContainerLogsZip`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L479) — `POST` (action)
    - [`getContainerLogsZipSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1973) — `POST` (action)
    - [`getFunctionsAdminToken`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L540) — `GET` (action)
    - [`getFunctionsAdminTokenSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2007) — `GET` (action)
    - [`getNetworkSecurityPerimeterConfiguration`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L773) — `GET` (action)
    - [`getNetworkTraceOperation`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L797) — `GET` (action)
    - [`getNetworkTraceOperationSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2178) — `GET` (action)
    - [`getNetworkTraceOperationSlotV2`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2316) — `GET` (action)
    - [`getNetworkTraceOperationV2`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L936) — `GET` (action)
    - [`getNetworkTraces`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L917) — `GET` (action)
    - [`getNetworkTracesSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2298) — `GET` (action)
    - [`getNetworkTracesSlotV2`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2344) — `GET` (action)
    - [`getNetworkTracesV2`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L964) — `GET` (action)
    - [`getOneDeployStatus`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L512) — `GET` (action)
    - [`getPrivateLinkResources`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1048) — `GET` (action)
    - [`getPrivateLinkResourcesSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2426) — `GET` (action)
    - [`getSitePhpErrorLogFlag`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1021) — `GET` (action)
    - [`getSitePhpErrorLogFlagSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2399) — `GET` (action)
    - [`getWebSiteContainerLogs`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L458) — `POST` (action)
    - [`getWebSiteContainerLogsSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1951) — `POST` (action)
    - [`isCloneable`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L670) — `POST` (action)
    - [`isCloneableSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2141) — `POST` (action)
    - [`list`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L184) — `GET` (list)
    - [`listApplicationSettings`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L255) — `POST` (action)
    - [`listApplicationSettingsSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1740) — `POST` (action)
    - [`listAzureStorageAccounts`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L309) — `POST` (action)
    - [`listAzureStorageAccountsSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1794) — `POST` (action)
    - [`listByResourceGroup`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1661) — `GET` (list)
    - [`listConnectionStrings`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L378) — `POST` (action)
    - [`listConnectionStringsSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1863) — `POST` (action)
    - [`listHistoryForWebApp`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1390) — `GET` (action)
    - [`listHostKeys`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L553) — `POST` (action)
    - [`listHostKeysSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2020) — `POST` (action)
    - [`listHybridConnections`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L642) — `GET` (action)
    - [`listHybridConnectionsSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2113) — `GET` (action)
    - [`listMetadata`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L405) — `POST` (action)
    - [`listMetadataSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1890) — `POST` (action)
    - [`listNetworkSecurityPerimeterConfigurations`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L757) — `GET` (action)
    - [`listPerfMonCounters`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1000) — `GET` (action)
    - [`listPerfMonCountersSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2378) — `GET` (action)
    - [`listPremierAddOns`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1034) — `GET` (action)
    - [`listPremierAddOnsSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2412) — `GET` (action)
    - [`listPublishingCredentials`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L417) — `POST` (action)
    - [`listPublishingCredentialsSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1902) — `POST` (action)
    - [`listPublishingProfileXmlWithSecrets`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1061) — `POST` (action)
    - [`listPublishingProfileXmlWithSecretsSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2439) — `POST` (action)
    - [`listRecommendedRulesForWebApp`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1419) — `GET` (action)
    - [`listRelayServiceConnections`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L656) — `GET` (action)
    - [`listRelayServiceConnectionsSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2127) — `GET` (action)
    - [`listSiteBackups`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L682) — `POST` (action)
    - [`listSiteBackupsSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2153) — `POST` (action)
    - [`listSitePushSettings`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L446) — `POST` (action)
    - [`listSitePushSettingsSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1939) — `POST` (action)
    - [`listSlotDifferencesFromProduction`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1169) — `POST` (action)
    - [`listSlotDifferencesSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2551) — `POST` (action)
    - [`listSnapshots`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1198) — `GET` (action)
    - [`listSnapshotsFromDRSecondary`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1212) — `GET` (action)
    - [`listSnapshotsFromDRSecondarySlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2594) — `GET` (action)
    - [`listSnapshotsSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2580) — `GET` (action)
    - [`listSyncFunctionTriggers`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L695) — `POST` (action)
    - [`listSyncFunctionTriggersSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2166) — `POST` (action)
    - [`listSyncStatus`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L565) — `POST` (action)
    - [`listSyncStatusSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2032) — `POST` (action)
    - [`listUsages`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1339) — `GET` (action)
    - [`listUsagesSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2721) — `GET` (action)
    - [`listWorkflowsConnections`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1374) — `POST` (action)
    - [`listWorkflowsConnectionsSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2757) — `POST` (action)
    - [`migrateMySql`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L743) — `POST` (action)
    - [`migrateStorage`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L719) — `PUT` (action)
    - [`refreshSiteSilos`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/SiteSilo.tsp#L86) — `POST` (action)
    - [`regenerateAccessKey`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1482) — `POST` (action)
    - [`resetAllFiltersForWebApp`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1463) — `POST` (action)
    - [`resetProductionSlotConfig`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1082) — `POST` (action)
    - [`resetSlotConfigurationSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2460) — `POST` (action)
    - [`restart`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1096) — `POST` (action)
    - [`restartSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2474) — `POST` (action)
    - [`restoreFromBackupBlob`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1124) — `POST` (action)
    - [`restoreFromBackupBlobSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2503) — `POST` (action)
    - [`restoreFromDeletedApp`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1139) — `POST` (action)
    - [`restoreFromDeletedAppSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2519) — `POST` (action)
    - [`restoreSnapshot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1154) — `POST` (action)
    - [`restoreSnapshotSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2535) — `POST` (action)
    - [`start`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1227) — `POST` (action)
    - [`startNetworkTrace`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1241) — `POST` (action)
    - [`startNetworkTraceSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2623) — `POST` (action)
    - [`startSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2609) — `POST` (action)
    - [`startWebSiteNetworkTrace`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L825) — `POST` (action)
    - [`startWebSiteNetworkTraceOperation`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L860) — `POST` (action)
    - [`startWebSiteNetworkTraceOperationSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2241) — `POST` (action)
    - [`startWebSiteNetworkTraceSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2206) — `POST` (action)
    - [`stop`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1284) — `POST` (action)
    - [`stopNetworkTrace`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1298) — `POST` (action)
    - [`stopNetworkTraceSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2679) — `POST` (action)
    - [`stopSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2665) — `POST` (action)
    - [`stopWebSiteNetworkTrace`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L901) — `POST` (action)
    - [`stopWebSiteNetworkTraceSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2282) — `POST` (action)
    - [`swapSlotSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2564) — `POST` (action)
    - [`swapSlotWithProduction`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1182) — `POST` (action)
    - [`syncFunctions`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L577) — `POST` (action)
    - [`syncFunctionsSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2044) — `POST` (action)
    - [`syncFunctionTriggers`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1327) — `POST` (action)
    - [`syncFunctionTriggersSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2709) — `POST` (action)
    - [`syncRepository`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1313) — `POST` (action)
    - [`syncRepositorySlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2695) — `POST` (action)
    - [`update`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L134) — `PATCH` (update)
    - [`updateApplicationSettings`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L240) — `PUT` (action)
    - [`updateApplicationSettingsSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1725) — `PUT` (action)
    - [`updateAuthSettings`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L267) — `PUT` (action)
    - [`updateAuthSettingsSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1752) — `PUT` (action)
    - [`updateAzureStorageAccounts`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L294) — `PUT` (action)
    - [`updateAzureStorageAccountsSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1779) — `PUT` (action)
    - [`updateBackupConfiguration`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L321) — `PUT` (action)
    - [`updateBackupConfigurationSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1806) — `PUT` (action)
    - [`updateConnectionStrings`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L363) — `PUT` (action)
    - [`updateConnectionStringsSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1848) — `PUT` (action)
    - [`updateMachineKey`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L707) — `POST` (action)
    - [`updateMetadata`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L390) — `PUT` (action)
    - [`updateMetadataSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1875) — `PUT` (action)
    - [`updateSitePushSettings`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L431) — `PUT` (action)
    - [`updateSitePushSettingsSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1924) — `PUT` (action)
    - [`validate`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1494) — `POST` (action)

### MAR-7B62C4CCDB17D97E

**Operation:** [`Microsoft.Web.Sites.listSnapshotsFromDRSecondary`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1220)  
**Location:** [`specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp:1220:3`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1220)  
**HTTP:** `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Web/sites/{name}/snapshotsdr`  
**Diagnostic (warning, model-as-resource):** This GET operation looks like a resource operation. Use @armResourceList or the corresponding standard ARM resource operation template instead of an action or unregistered operation.  
**Correlation:** `matched`  
**Recommendation (correct-resource-operation-decorator):** Review whether this operation is intended to be a resource lifecycle or list operation. If so, use `@armResourceList` with the exact appropriate registered resource model, or use a matching standard ARM resource operation template. If it is genuinely an action, preserve its current route and HTTP verb and review whether the inferred resource shape is intentional; changing the verb is not an automatic fix. The suggested remediation has not been validated.

**Evidence:**

- The semantic operation resolves to `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Web/sites/{name}/snapshotsdr`.
- The rule classified this operation as resource-shaped using decorators and parameter metadata. This is not proof of intended scope; classification requires review.
- The diagnostic reports HTTP verb `GET`.
- The rule recommends `@armResourceList` from the matched route and response shape.
- 1 resolved resource record(s) contain the exact semantic operation.

**Correlated resource records and operations:**

- [`Microsoft.Web/sites`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L14)
  - Scope: resource group scope
  - Resource instance path: `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Web/sites/{name}`
  - Operations:
    - [`analyzeCustomHostname`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L195) — `GET` (action)
    - [`analyzeCustomHostnameSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1678) — `GET` (action)
    - [`applySlotConfigToProduction`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L214) — `POST` (action)
    - [`applySlotConfigurationSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1698) — `POST` (action)
    - [`backup`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L228) — `POST` (action)
    - [`backupSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1712) — `POST` (action)
    - [`createOneDeployOperation`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L525) — `PUT` (action)
    - [`createOrUpdate`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L117) — `PUT` (createOrUpdate)
    - [`createOrUpdateHostSecret`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L589) — `PUT` (action)
    - [`createOrUpdateHostSecretSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2056) — `PUT` (action)
    - [`delete`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L153) — `DELETE` (delete)
    - [`deleteBackupConfiguration`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L336) — `DELETE` (action)
    - [`deleteBackupConfigurationSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1821) — `DELETE` (action)
    - [`deleteHostSecret`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L615) — `DELETE` (action)
    - [`deleteHostSecretSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2086) — `DELETE` (action)
    - [`deployWorkflowArtifacts`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1360) — `POST` (action)
    - [`deployWorkflowArtifactsSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2742) — `POST` (action)
    - [`disableAllForWebApp`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1448) — `POST` (action)
    - [`discoverBackup`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L500) — `POST` (action)
    - [`discoverBackupSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1995) — `POST` (action)
    - [`generateNewSitePublishingPassword`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L984) — `POST` (action)
    - [`generateNewSitePublishingPasswordSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2362) — `POST` (action)
    - [`get`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L107) — `GET` (read)
    - [`getAuthSettings`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L282) — `POST` (action)
    - [`getAuthSettingsSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1767) — `POST` (action)
    - [`getBackupConfiguration`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L351) — `POST` (action)
    - [`getBackupConfigurationSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1836) — `POST` (action)
    - [`getContainerLogsZip`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L479) — `POST` (action)
    - [`getContainerLogsZipSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1973) — `POST` (action)
    - [`getFunctionsAdminToken`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L540) — `GET` (action)
    - [`getFunctionsAdminTokenSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2007) — `GET` (action)
    - [`getNetworkSecurityPerimeterConfiguration`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L773) — `GET` (action)
    - [`getNetworkTraceOperation`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L797) — `GET` (action)
    - [`getNetworkTraceOperationSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2178) — `GET` (action)
    - [`getNetworkTraceOperationSlotV2`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2316) — `GET` (action)
    - [`getNetworkTraceOperationV2`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L936) — `GET` (action)
    - [`getNetworkTraces`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L917) — `GET` (action)
    - [`getNetworkTracesSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2298) — `GET` (action)
    - [`getNetworkTracesSlotV2`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2344) — `GET` (action)
    - [`getNetworkTracesV2`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L964) — `GET` (action)
    - [`getOneDeployStatus`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L512) — `GET` (action)
    - [`getPrivateLinkResources`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1048) — `GET` (action)
    - [`getPrivateLinkResourcesSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2426) — `GET` (action)
    - [`getSitePhpErrorLogFlag`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1021) — `GET` (action)
    - [`getSitePhpErrorLogFlagSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2399) — `GET` (action)
    - [`getWebSiteContainerLogs`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L458) — `POST` (action)
    - [`getWebSiteContainerLogsSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1951) — `POST` (action)
    - [`isCloneable`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L670) — `POST` (action)
    - [`isCloneableSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2141) — `POST` (action)
    - [`list`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L184) — `GET` (list)
    - [`listApplicationSettings`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L255) — `POST` (action)
    - [`listApplicationSettingsSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1740) — `POST` (action)
    - [`listAzureStorageAccounts`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L309) — `POST` (action)
    - [`listAzureStorageAccountsSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1794) — `POST` (action)
    - [`listByResourceGroup`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1661) — `GET` (list)
    - [`listConnectionStrings`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L378) — `POST` (action)
    - [`listConnectionStringsSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1863) — `POST` (action)
    - [`listHistoryForWebApp`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1390) — `GET` (action)
    - [`listHostKeys`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L553) — `POST` (action)
    - [`listHostKeysSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2020) — `POST` (action)
    - [`listHybridConnections`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L642) — `GET` (action)
    - [`listHybridConnectionsSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2113) — `GET` (action)
    - [`listMetadata`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L405) — `POST` (action)
    - [`listMetadataSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1890) — `POST` (action)
    - [`listNetworkSecurityPerimeterConfigurations`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L757) — `GET` (action)
    - [`listPerfMonCounters`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1000) — `GET` (action)
    - [`listPerfMonCountersSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2378) — `GET` (action)
    - [`listPremierAddOns`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1034) — `GET` (action)
    - [`listPremierAddOnsSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2412) — `GET` (action)
    - [`listPublishingCredentials`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L417) — `POST` (action)
    - [`listPublishingCredentialsSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1902) — `POST` (action)
    - [`listPublishingProfileXmlWithSecrets`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1061) — `POST` (action)
    - [`listPublishingProfileXmlWithSecretsSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2439) — `POST` (action)
    - [`listRecommendedRulesForWebApp`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1419) — `GET` (action)
    - [`listRelayServiceConnections`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L656) — `GET` (action)
    - [`listRelayServiceConnectionsSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2127) — `GET` (action)
    - [`listSiteBackups`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L682) — `POST` (action)
    - [`listSiteBackupsSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2153) — `POST` (action)
    - [`listSitePushSettings`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L446) — `POST` (action)
    - [`listSitePushSettingsSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1939) — `POST` (action)
    - [`listSlotDifferencesFromProduction`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1169) — `POST` (action)
    - [`listSlotDifferencesSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2551) — `POST` (action)
    - [`listSnapshots`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1198) — `GET` (action)
    - [`listSnapshotsFromDRSecondary`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1212) — `GET` (action)
    - [`listSnapshotsFromDRSecondarySlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2594) — `GET` (action)
    - [`listSnapshotsSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2580) — `GET` (action)
    - [`listSyncFunctionTriggers`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L695) — `POST` (action)
    - [`listSyncFunctionTriggersSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2166) — `POST` (action)
    - [`listSyncStatus`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L565) — `POST` (action)
    - [`listSyncStatusSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2032) — `POST` (action)
    - [`listUsages`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1339) — `GET` (action)
    - [`listUsagesSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2721) — `GET` (action)
    - [`listWorkflowsConnections`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1374) — `POST` (action)
    - [`listWorkflowsConnectionsSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2757) — `POST` (action)
    - [`migrateMySql`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L743) — `POST` (action)
    - [`migrateStorage`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L719) — `PUT` (action)
    - [`refreshSiteSilos`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/SiteSilo.tsp#L86) — `POST` (action)
    - [`regenerateAccessKey`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1482) — `POST` (action)
    - [`resetAllFiltersForWebApp`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1463) — `POST` (action)
    - [`resetProductionSlotConfig`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1082) — `POST` (action)
    - [`resetSlotConfigurationSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2460) — `POST` (action)
    - [`restart`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1096) — `POST` (action)
    - [`restartSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2474) — `POST` (action)
    - [`restoreFromBackupBlob`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1124) — `POST` (action)
    - [`restoreFromBackupBlobSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2503) — `POST` (action)
    - [`restoreFromDeletedApp`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1139) — `POST` (action)
    - [`restoreFromDeletedAppSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2519) — `POST` (action)
    - [`restoreSnapshot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1154) — `POST` (action)
    - [`restoreSnapshotSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2535) — `POST` (action)
    - [`start`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1227) — `POST` (action)
    - [`startNetworkTrace`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1241) — `POST` (action)
    - [`startNetworkTraceSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2623) — `POST` (action)
    - [`startSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2609) — `POST` (action)
    - [`startWebSiteNetworkTrace`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L825) — `POST` (action)
    - [`startWebSiteNetworkTraceOperation`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L860) — `POST` (action)
    - [`startWebSiteNetworkTraceOperationSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2241) — `POST` (action)
    - [`startWebSiteNetworkTraceSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2206) — `POST` (action)
    - [`stop`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1284) — `POST` (action)
    - [`stopNetworkTrace`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1298) — `POST` (action)
    - [`stopNetworkTraceSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2679) — `POST` (action)
    - [`stopSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2665) — `POST` (action)
    - [`stopWebSiteNetworkTrace`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L901) — `POST` (action)
    - [`stopWebSiteNetworkTraceSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2282) — `POST` (action)
    - [`swapSlotSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2564) — `POST` (action)
    - [`swapSlotWithProduction`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1182) — `POST` (action)
    - [`syncFunctions`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L577) — `POST` (action)
    - [`syncFunctionsSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2044) — `POST` (action)
    - [`syncFunctionTriggers`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1327) — `POST` (action)
    - [`syncFunctionTriggersSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2709) — `POST` (action)
    - [`syncRepository`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1313) — `POST` (action)
    - [`syncRepositorySlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2695) — `POST` (action)
    - [`update`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L134) — `PATCH` (update)
    - [`updateApplicationSettings`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L240) — `PUT` (action)
    - [`updateApplicationSettingsSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1725) — `PUT` (action)
    - [`updateAuthSettings`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L267) — `PUT` (action)
    - [`updateAuthSettingsSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1752) — `PUT` (action)
    - [`updateAzureStorageAccounts`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L294) — `PUT` (action)
    - [`updateAzureStorageAccountsSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1779) — `PUT` (action)
    - [`updateBackupConfiguration`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L321) — `PUT` (action)
    - [`updateBackupConfigurationSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1806) — `PUT` (action)
    - [`updateConnectionStrings`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L363) — `PUT` (action)
    - [`updateConnectionStringsSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1848) — `PUT` (action)
    - [`updateMachineKey`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L707) — `POST` (action)
    - [`updateMetadata`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L390) — `PUT` (action)
    - [`updateMetadataSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1875) — `PUT` (action)
    - [`updateSitePushSettings`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L431) — `PUT` (action)
    - [`updateSitePushSettingsSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1924) — `PUT` (action)
    - [`validate`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1494) — `POST` (action)

### MAR-89DEAC15D2C5D1BD

**Operation:** [`Microsoft.Web.SiteRecommendations.listHistoryForWebApp`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1399)  
**Location:** [`specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp:1399:3`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1399)  
**HTTP:** `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Web/sites/{name}/recommendationHistory`  
**Diagnostic (warning, model-as-resource):** This GET operation looks like a resource operation. Use @armResourceList or the corresponding standard ARM resource operation template instead of an action or unregistered operation.  
**Correlation:** `matched`  
**Recommendation (correct-resource-operation-decorator):** Review whether this operation is intended to be a resource lifecycle or list operation. If so, use `@armResourceList` with the exact appropriate registered resource model, or use a matching standard ARM resource operation template. If it is genuinely an action, preserve its current route and HTTP verb and review whether the inferred resource shape is intentional; changing the verb is not an automatic fix. The suggested remediation has not been validated.

**Evidence:**

- The semantic operation resolves to `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Web/sites/{name}/recommendationHistory`.
- The rule classified this operation as resource-shaped using decorators and parameter metadata. This is not proof of intended scope; classification requires review.
- The diagnostic reports HTTP verb `GET`.
- The rule recommends `@armResourceList` from the matched route and response shape.
- 1 resolved resource record(s) contain the exact semantic operation.

**Correlated resource records and operations:**

- [`Microsoft.Web/sites`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L14)
  - Scope: resource group scope
  - Resource instance path: `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Web/sites/{name}`
  - Operations:
    - [`analyzeCustomHostname`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L195) — `GET` (action)
    - [`analyzeCustomHostnameSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1678) — `GET` (action)
    - [`applySlotConfigToProduction`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L214) — `POST` (action)
    - [`applySlotConfigurationSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1698) — `POST` (action)
    - [`backup`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L228) — `POST` (action)
    - [`backupSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1712) — `POST` (action)
    - [`createOneDeployOperation`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L525) — `PUT` (action)
    - [`createOrUpdate`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L117) — `PUT` (createOrUpdate)
    - [`createOrUpdateHostSecret`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L589) — `PUT` (action)
    - [`createOrUpdateHostSecretSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2056) — `PUT` (action)
    - [`delete`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L153) — `DELETE` (delete)
    - [`deleteBackupConfiguration`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L336) — `DELETE` (action)
    - [`deleteBackupConfigurationSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1821) — `DELETE` (action)
    - [`deleteHostSecret`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L615) — `DELETE` (action)
    - [`deleteHostSecretSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2086) — `DELETE` (action)
    - [`deployWorkflowArtifacts`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1360) — `POST` (action)
    - [`deployWorkflowArtifactsSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2742) — `POST` (action)
    - [`disableAllForWebApp`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1448) — `POST` (action)
    - [`discoverBackup`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L500) — `POST` (action)
    - [`discoverBackupSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1995) — `POST` (action)
    - [`generateNewSitePublishingPassword`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L984) — `POST` (action)
    - [`generateNewSitePublishingPasswordSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2362) — `POST` (action)
    - [`get`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L107) — `GET` (read)
    - [`getAuthSettings`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L282) — `POST` (action)
    - [`getAuthSettingsSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1767) — `POST` (action)
    - [`getBackupConfiguration`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L351) — `POST` (action)
    - [`getBackupConfigurationSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1836) — `POST` (action)
    - [`getContainerLogsZip`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L479) — `POST` (action)
    - [`getContainerLogsZipSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1973) — `POST` (action)
    - [`getFunctionsAdminToken`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L540) — `GET` (action)
    - [`getFunctionsAdminTokenSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2007) — `GET` (action)
    - [`getNetworkSecurityPerimeterConfiguration`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L773) — `GET` (action)
    - [`getNetworkTraceOperation`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L797) — `GET` (action)
    - [`getNetworkTraceOperationSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2178) — `GET` (action)
    - [`getNetworkTraceOperationSlotV2`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2316) — `GET` (action)
    - [`getNetworkTraceOperationV2`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L936) — `GET` (action)
    - [`getNetworkTraces`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L917) — `GET` (action)
    - [`getNetworkTracesSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2298) — `GET` (action)
    - [`getNetworkTracesSlotV2`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2344) — `GET` (action)
    - [`getNetworkTracesV2`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L964) — `GET` (action)
    - [`getOneDeployStatus`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L512) — `GET` (action)
    - [`getPrivateLinkResources`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1048) — `GET` (action)
    - [`getPrivateLinkResourcesSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2426) — `GET` (action)
    - [`getSitePhpErrorLogFlag`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1021) — `GET` (action)
    - [`getSitePhpErrorLogFlagSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2399) — `GET` (action)
    - [`getWebSiteContainerLogs`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L458) — `POST` (action)
    - [`getWebSiteContainerLogsSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1951) — `POST` (action)
    - [`isCloneable`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L670) — `POST` (action)
    - [`isCloneableSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2141) — `POST` (action)
    - [`list`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L184) — `GET` (list)
    - [`listApplicationSettings`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L255) — `POST` (action)
    - [`listApplicationSettingsSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1740) — `POST` (action)
    - [`listAzureStorageAccounts`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L309) — `POST` (action)
    - [`listAzureStorageAccountsSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1794) — `POST` (action)
    - [`listByResourceGroup`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1661) — `GET` (list)
    - [`listConnectionStrings`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L378) — `POST` (action)
    - [`listConnectionStringsSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1863) — `POST` (action)
    - [`listHistoryForWebApp`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1390) — `GET` (action)
    - [`listHostKeys`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L553) — `POST` (action)
    - [`listHostKeysSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2020) — `POST` (action)
    - [`listHybridConnections`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L642) — `GET` (action)
    - [`listHybridConnectionsSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2113) — `GET` (action)
    - [`listMetadata`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L405) — `POST` (action)
    - [`listMetadataSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1890) — `POST` (action)
    - [`listNetworkSecurityPerimeterConfigurations`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L757) — `GET` (action)
    - [`listPerfMonCounters`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1000) — `GET` (action)
    - [`listPerfMonCountersSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2378) — `GET` (action)
    - [`listPremierAddOns`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1034) — `GET` (action)
    - [`listPremierAddOnsSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2412) — `GET` (action)
    - [`listPublishingCredentials`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L417) — `POST` (action)
    - [`listPublishingCredentialsSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1902) — `POST` (action)
    - [`listPublishingProfileXmlWithSecrets`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1061) — `POST` (action)
    - [`listPublishingProfileXmlWithSecretsSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2439) — `POST` (action)
    - [`listRecommendedRulesForWebApp`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1419) — `GET` (action)
    - [`listRelayServiceConnections`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L656) — `GET` (action)
    - [`listRelayServiceConnectionsSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2127) — `GET` (action)
    - [`listSiteBackups`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L682) — `POST` (action)
    - [`listSiteBackupsSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2153) — `POST` (action)
    - [`listSitePushSettings`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L446) — `POST` (action)
    - [`listSitePushSettingsSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1939) — `POST` (action)
    - [`listSlotDifferencesFromProduction`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1169) — `POST` (action)
    - [`listSlotDifferencesSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2551) — `POST` (action)
    - [`listSnapshots`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1198) — `GET` (action)
    - [`listSnapshotsFromDRSecondary`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1212) — `GET` (action)
    - [`listSnapshotsFromDRSecondarySlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2594) — `GET` (action)
    - [`listSnapshotsSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2580) — `GET` (action)
    - [`listSyncFunctionTriggers`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L695) — `POST` (action)
    - [`listSyncFunctionTriggersSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2166) — `POST` (action)
    - [`listSyncStatus`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L565) — `POST` (action)
    - [`listSyncStatusSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2032) — `POST` (action)
    - [`listUsages`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1339) — `GET` (action)
    - [`listUsagesSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2721) — `GET` (action)
    - [`listWorkflowsConnections`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1374) — `POST` (action)
    - [`listWorkflowsConnectionsSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2757) — `POST` (action)
    - [`migrateMySql`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L743) — `POST` (action)
    - [`migrateStorage`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L719) — `PUT` (action)
    - [`refreshSiteSilos`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/SiteSilo.tsp#L86) — `POST` (action)
    - [`regenerateAccessKey`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1482) — `POST` (action)
    - [`resetAllFiltersForWebApp`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1463) — `POST` (action)
    - [`resetProductionSlotConfig`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1082) — `POST` (action)
    - [`resetSlotConfigurationSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2460) — `POST` (action)
    - [`restart`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1096) — `POST` (action)
    - [`restartSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2474) — `POST` (action)
    - [`restoreFromBackupBlob`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1124) — `POST` (action)
    - [`restoreFromBackupBlobSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2503) — `POST` (action)
    - [`restoreFromDeletedApp`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1139) — `POST` (action)
    - [`restoreFromDeletedAppSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2519) — `POST` (action)
    - [`restoreSnapshot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1154) — `POST` (action)
    - [`restoreSnapshotSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2535) — `POST` (action)
    - [`start`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1227) — `POST` (action)
    - [`startNetworkTrace`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1241) — `POST` (action)
    - [`startNetworkTraceSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2623) — `POST` (action)
    - [`startSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2609) — `POST` (action)
    - [`startWebSiteNetworkTrace`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L825) — `POST` (action)
    - [`startWebSiteNetworkTraceOperation`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L860) — `POST` (action)
    - [`startWebSiteNetworkTraceOperationSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2241) — `POST` (action)
    - [`startWebSiteNetworkTraceSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2206) — `POST` (action)
    - [`stop`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1284) — `POST` (action)
    - [`stopNetworkTrace`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1298) — `POST` (action)
    - [`stopNetworkTraceSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2679) — `POST` (action)
    - [`stopSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2665) — `POST` (action)
    - [`stopWebSiteNetworkTrace`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L901) — `POST` (action)
    - [`stopWebSiteNetworkTraceSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2282) — `POST` (action)
    - [`swapSlotSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2564) — `POST` (action)
    - [`swapSlotWithProduction`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1182) — `POST` (action)
    - [`syncFunctions`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L577) — `POST` (action)
    - [`syncFunctionsSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2044) — `POST` (action)
    - [`syncFunctionTriggers`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1327) — `POST` (action)
    - [`syncFunctionTriggersSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2709) — `POST` (action)
    - [`syncRepository`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1313) — `POST` (action)
    - [`syncRepositorySlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2695) — `POST` (action)
    - [`update`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L134) — `PATCH` (update)
    - [`updateApplicationSettings`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L240) — `PUT` (action)
    - [`updateApplicationSettingsSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1725) — `PUT` (action)
    - [`updateAuthSettings`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L267) — `PUT` (action)
    - [`updateAuthSettingsSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1752) — `PUT` (action)
    - [`updateAzureStorageAccounts`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L294) — `PUT` (action)
    - [`updateAzureStorageAccountsSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1779) — `PUT` (action)
    - [`updateBackupConfiguration`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L321) — `PUT` (action)
    - [`updateBackupConfigurationSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1806) — `PUT` (action)
    - [`updateConnectionStrings`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L363) — `PUT` (action)
    - [`updateConnectionStringsSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1848) — `PUT` (action)
    - [`updateMachineKey`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L707) — `POST` (action)
    - [`updateMetadata`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L390) — `PUT` (action)
    - [`updateMetadataSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1875) — `PUT` (action)
    - [`updateSitePushSettings`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L431) — `PUT` (action)
    - [`updateSitePushSettingsSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1924) — `PUT` (action)
    - [`validate`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1494) — `POST` (action)

### MAR-08B4990B944D1ECD

**Operation:** [`Microsoft.Web.SiteRecommendations.listRecommendedRulesForWebApp`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1428)  
**Location:** [`specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp:1428:3`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1428)  
**HTTP:** `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Web/sites/{name}/recommendations`  
**Diagnostic (warning, model-as-resource):** This GET operation looks like a resource operation. Use @armResourceList or the corresponding standard ARM resource operation template instead of an action or unregistered operation.  
**Correlation:** `matched`  
**Recommendation (correct-resource-operation-decorator):** Review whether this operation is intended to be a resource lifecycle or list operation. If so, use `@armResourceList` with the exact appropriate registered resource model, or use a matching standard ARM resource operation template. If it is genuinely an action, preserve its current route and HTTP verb and review whether the inferred resource shape is intentional; changing the verb is not an automatic fix. The suggested remediation has not been validated.

**Evidence:**

- The semantic operation resolves to `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Web/sites/{name}/recommendations`.
- The rule classified this operation as resource-shaped using decorators and parameter metadata. This is not proof of intended scope; classification requires review.
- The diagnostic reports HTTP verb `GET`.
- The rule recommends `@armResourceList` from the matched route and response shape.
- 1 resolved resource record(s) contain the exact semantic operation.

**Correlated resource records and operations:**

- [`Microsoft.Web/sites`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L14)
  - Scope: resource group scope
  - Resource instance path: `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Web/sites/{name}`
  - Operations:
    - [`analyzeCustomHostname`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L195) — `GET` (action)
    - [`analyzeCustomHostnameSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1678) — `GET` (action)
    - [`applySlotConfigToProduction`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L214) — `POST` (action)
    - [`applySlotConfigurationSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1698) — `POST` (action)
    - [`backup`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L228) — `POST` (action)
    - [`backupSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1712) — `POST` (action)
    - [`createOneDeployOperation`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L525) — `PUT` (action)
    - [`createOrUpdate`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L117) — `PUT` (createOrUpdate)
    - [`createOrUpdateHostSecret`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L589) — `PUT` (action)
    - [`createOrUpdateHostSecretSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2056) — `PUT` (action)
    - [`delete`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L153) — `DELETE` (delete)
    - [`deleteBackupConfiguration`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L336) — `DELETE` (action)
    - [`deleteBackupConfigurationSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1821) — `DELETE` (action)
    - [`deleteHostSecret`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L615) — `DELETE` (action)
    - [`deleteHostSecretSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2086) — `DELETE` (action)
    - [`deployWorkflowArtifacts`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1360) — `POST` (action)
    - [`deployWorkflowArtifactsSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2742) — `POST` (action)
    - [`disableAllForWebApp`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1448) — `POST` (action)
    - [`discoverBackup`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L500) — `POST` (action)
    - [`discoverBackupSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1995) — `POST` (action)
    - [`generateNewSitePublishingPassword`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L984) — `POST` (action)
    - [`generateNewSitePublishingPasswordSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2362) — `POST` (action)
    - [`get`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L107) — `GET` (read)
    - [`getAuthSettings`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L282) — `POST` (action)
    - [`getAuthSettingsSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1767) — `POST` (action)
    - [`getBackupConfiguration`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L351) — `POST` (action)
    - [`getBackupConfigurationSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1836) — `POST` (action)
    - [`getContainerLogsZip`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L479) — `POST` (action)
    - [`getContainerLogsZipSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1973) — `POST` (action)
    - [`getFunctionsAdminToken`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L540) — `GET` (action)
    - [`getFunctionsAdminTokenSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2007) — `GET` (action)
    - [`getNetworkSecurityPerimeterConfiguration`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L773) — `GET` (action)
    - [`getNetworkTraceOperation`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L797) — `GET` (action)
    - [`getNetworkTraceOperationSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2178) — `GET` (action)
    - [`getNetworkTraceOperationSlotV2`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2316) — `GET` (action)
    - [`getNetworkTraceOperationV2`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L936) — `GET` (action)
    - [`getNetworkTraces`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L917) — `GET` (action)
    - [`getNetworkTracesSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2298) — `GET` (action)
    - [`getNetworkTracesSlotV2`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2344) — `GET` (action)
    - [`getNetworkTracesV2`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L964) — `GET` (action)
    - [`getOneDeployStatus`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L512) — `GET` (action)
    - [`getPrivateLinkResources`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1048) — `GET` (action)
    - [`getPrivateLinkResourcesSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2426) — `GET` (action)
    - [`getSitePhpErrorLogFlag`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1021) — `GET` (action)
    - [`getSitePhpErrorLogFlagSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2399) — `GET` (action)
    - [`getWebSiteContainerLogs`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L458) — `POST` (action)
    - [`getWebSiteContainerLogsSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1951) — `POST` (action)
    - [`isCloneable`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L670) — `POST` (action)
    - [`isCloneableSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2141) — `POST` (action)
    - [`list`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L184) — `GET` (list)
    - [`listApplicationSettings`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L255) — `POST` (action)
    - [`listApplicationSettingsSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1740) — `POST` (action)
    - [`listAzureStorageAccounts`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L309) — `POST` (action)
    - [`listAzureStorageAccountsSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1794) — `POST` (action)
    - [`listByResourceGroup`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1661) — `GET` (list)
    - [`listConnectionStrings`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L378) — `POST` (action)
    - [`listConnectionStringsSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1863) — `POST` (action)
    - [`listHistoryForWebApp`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1390) — `GET` (action)
    - [`listHostKeys`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L553) — `POST` (action)
    - [`listHostKeysSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2020) — `POST` (action)
    - [`listHybridConnections`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L642) — `GET` (action)
    - [`listHybridConnectionsSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2113) — `GET` (action)
    - [`listMetadata`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L405) — `POST` (action)
    - [`listMetadataSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1890) — `POST` (action)
    - [`listNetworkSecurityPerimeterConfigurations`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L757) — `GET` (action)
    - [`listPerfMonCounters`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1000) — `GET` (action)
    - [`listPerfMonCountersSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2378) — `GET` (action)
    - [`listPremierAddOns`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1034) — `GET` (action)
    - [`listPremierAddOnsSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2412) — `GET` (action)
    - [`listPublishingCredentials`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L417) — `POST` (action)
    - [`listPublishingCredentialsSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1902) — `POST` (action)
    - [`listPublishingProfileXmlWithSecrets`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1061) — `POST` (action)
    - [`listPublishingProfileXmlWithSecretsSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2439) — `POST` (action)
    - [`listRecommendedRulesForWebApp`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1419) — `GET` (action)
    - [`listRelayServiceConnections`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L656) — `GET` (action)
    - [`listRelayServiceConnectionsSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2127) — `GET` (action)
    - [`listSiteBackups`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L682) — `POST` (action)
    - [`listSiteBackupsSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2153) — `POST` (action)
    - [`listSitePushSettings`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L446) — `POST` (action)
    - [`listSitePushSettingsSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1939) — `POST` (action)
    - [`listSlotDifferencesFromProduction`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1169) — `POST` (action)
    - [`listSlotDifferencesSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2551) — `POST` (action)
    - [`listSnapshots`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1198) — `GET` (action)
    - [`listSnapshotsFromDRSecondary`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1212) — `GET` (action)
    - [`listSnapshotsFromDRSecondarySlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2594) — `GET` (action)
    - [`listSnapshotsSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2580) — `GET` (action)
    - [`listSyncFunctionTriggers`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L695) — `POST` (action)
    - [`listSyncFunctionTriggersSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2166) — `POST` (action)
    - [`listSyncStatus`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L565) — `POST` (action)
    - [`listSyncStatusSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2032) — `POST` (action)
    - [`listUsages`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1339) — `GET` (action)
    - [`listUsagesSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2721) — `GET` (action)
    - [`listWorkflowsConnections`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1374) — `POST` (action)
    - [`listWorkflowsConnectionsSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2757) — `POST` (action)
    - [`migrateMySql`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L743) — `POST` (action)
    - [`migrateStorage`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L719) — `PUT` (action)
    - [`refreshSiteSilos`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/SiteSilo.tsp#L86) — `POST` (action)
    - [`regenerateAccessKey`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1482) — `POST` (action)
    - [`resetAllFiltersForWebApp`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1463) — `POST` (action)
    - [`resetProductionSlotConfig`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1082) — `POST` (action)
    - [`resetSlotConfigurationSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2460) — `POST` (action)
    - [`restart`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1096) — `POST` (action)
    - [`restartSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2474) — `POST` (action)
    - [`restoreFromBackupBlob`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1124) — `POST` (action)
    - [`restoreFromBackupBlobSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2503) — `POST` (action)
    - [`restoreFromDeletedApp`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1139) — `POST` (action)
    - [`restoreFromDeletedAppSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2519) — `POST` (action)
    - [`restoreSnapshot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1154) — `POST` (action)
    - [`restoreSnapshotSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2535) — `POST` (action)
    - [`start`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1227) — `POST` (action)
    - [`startNetworkTrace`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1241) — `POST` (action)
    - [`startNetworkTraceSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2623) — `POST` (action)
    - [`startSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2609) — `POST` (action)
    - [`startWebSiteNetworkTrace`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L825) — `POST` (action)
    - [`startWebSiteNetworkTraceOperation`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L860) — `POST` (action)
    - [`startWebSiteNetworkTraceOperationSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2241) — `POST` (action)
    - [`startWebSiteNetworkTraceSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2206) — `POST` (action)
    - [`stop`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1284) — `POST` (action)
    - [`stopNetworkTrace`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1298) — `POST` (action)
    - [`stopNetworkTraceSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2679) — `POST` (action)
    - [`stopSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2665) — `POST` (action)
    - [`stopWebSiteNetworkTrace`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L901) — `POST` (action)
    - [`stopWebSiteNetworkTraceSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2282) — `POST` (action)
    - [`swapSlotSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2564) — `POST` (action)
    - [`swapSlotWithProduction`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1182) — `POST` (action)
    - [`syncFunctions`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L577) — `POST` (action)
    - [`syncFunctionsSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2044) — `POST` (action)
    - [`syncFunctionTriggers`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1327) — `POST` (action)
    - [`syncFunctionTriggersSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2709) — `POST` (action)
    - [`syncRepository`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1313) — `POST` (action)
    - [`syncRepositorySlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2695) — `POST` (action)
    - [`update`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L134) — `PATCH` (update)
    - [`updateApplicationSettings`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L240) — `PUT` (action)
    - [`updateApplicationSettingsSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1725) — `PUT` (action)
    - [`updateAuthSettings`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L267) — `PUT` (action)
    - [`updateAuthSettingsSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1752) — `PUT` (action)
    - [`updateAzureStorageAccounts`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L294) — `PUT` (action)
    - [`updateAzureStorageAccountsSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1779) — `PUT` (action)
    - [`updateBackupConfiguration`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L321) — `PUT` (action)
    - [`updateBackupConfigurationSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1806) — `PUT` (action)
    - [`updateConnectionStrings`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L363) — `PUT` (action)
    - [`updateConnectionStringsSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1848) — `PUT` (action)
    - [`updateMachineKey`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L707) — `POST` (action)
    - [`updateMetadata`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L390) — `PUT` (action)
    - [`updateMetadataSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1875) — `PUT` (action)
    - [`updateSitePushSettings`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L431) — `PUT` (action)
    - [`updateSitePushSettingsSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1924) — `PUT` (action)
    - [`validate`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1494) — `POST` (action)

### MAR-9D7AA2C90C06E52E

**Operation:** [`Microsoft.Web.WebApps.getPrivateLinkResourcesSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2432)  
**Location:** [`specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp:2432:3`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2432)  
**HTTP:** `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Web/sites/{name}/slots/{slot}/privateLinkResources`  
**Diagnostic (warning, model-as-resource):** This GET operation looks like a resource operation. Use @armResourceList or the corresponding standard ARM resource operation template instead of an action or unregistered operation.  
**Correlation:** `matched`  
**Recommendation (correct-resource-operation-decorator):** Review whether this operation is intended to be a resource lifecycle or list operation. If so, use `@armResourceList` with the exact appropriate registered resource model, or use a matching standard ARM resource operation template. If it is genuinely an action, preserve its current route and HTTP verb and review whether the inferred resource shape is intentional; changing the verb is not an automatic fix. The suggested remediation has not been validated.

**Evidence:**

- The semantic operation resolves to `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Web/sites/{name}/slots/{slot}/privateLinkResources`.
- The rule classified this operation as resource-shaped using decorators and parameter metadata. This is not proof of intended scope; classification requires review.
- The diagnostic reports HTTP verb `GET`.
- The rule recommends `@armResourceList` from the matched route and response shape.
- 2 resolved resource record(s) contain the exact semantic operation.

**Correlated resource records and operations:**

- [`Microsoft.Web/sites`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L14)
  - Scope: resource group scope
  - Resource instance path: `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Web/sites/{name}`
  - Operations:
    - [`analyzeCustomHostname`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L195) — `GET` (action)
    - [`analyzeCustomHostnameSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1678) — `GET` (action)
    - [`applySlotConfigToProduction`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L214) — `POST` (action)
    - [`applySlotConfigurationSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1698) — `POST` (action)
    - [`backup`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L228) — `POST` (action)
    - [`backupSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1712) — `POST` (action)
    - [`createOneDeployOperation`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L525) — `PUT` (action)
    - [`createOrUpdate`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L117) — `PUT` (createOrUpdate)
    - [`createOrUpdateHostSecret`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L589) — `PUT` (action)
    - [`createOrUpdateHostSecretSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2056) — `PUT` (action)
    - [`delete`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L153) — `DELETE` (delete)
    - [`deleteBackupConfiguration`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L336) — `DELETE` (action)
    - [`deleteBackupConfigurationSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1821) — `DELETE` (action)
    - [`deleteHostSecret`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L615) — `DELETE` (action)
    - [`deleteHostSecretSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2086) — `DELETE` (action)
    - [`deployWorkflowArtifacts`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1360) — `POST` (action)
    - [`deployWorkflowArtifactsSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2742) — `POST` (action)
    - [`disableAllForWebApp`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1448) — `POST` (action)
    - [`discoverBackup`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L500) — `POST` (action)
    - [`discoverBackupSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1995) — `POST` (action)
    - [`generateNewSitePublishingPassword`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L984) — `POST` (action)
    - [`generateNewSitePublishingPasswordSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2362) — `POST` (action)
    - [`get`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L107) — `GET` (read)
    - [`getAuthSettings`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L282) — `POST` (action)
    - [`getAuthSettingsSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1767) — `POST` (action)
    - [`getBackupConfiguration`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L351) — `POST` (action)
    - [`getBackupConfigurationSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1836) — `POST` (action)
    - [`getContainerLogsZip`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L479) — `POST` (action)
    - [`getContainerLogsZipSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1973) — `POST` (action)
    - [`getFunctionsAdminToken`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L540) — `GET` (action)
    - [`getFunctionsAdminTokenSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2007) — `GET` (action)
    - [`getNetworkSecurityPerimeterConfiguration`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L773) — `GET` (action)
    - [`getNetworkTraceOperation`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L797) — `GET` (action)
    - [`getNetworkTraceOperationSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2178) — `GET` (action)
    - [`getNetworkTraceOperationSlotV2`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2316) — `GET` (action)
    - [`getNetworkTraceOperationV2`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L936) — `GET` (action)
    - [`getNetworkTraces`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L917) — `GET` (action)
    - [`getNetworkTracesSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2298) — `GET` (action)
    - [`getNetworkTracesSlotV2`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2344) — `GET` (action)
    - [`getNetworkTracesV2`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L964) — `GET` (action)
    - [`getOneDeployStatus`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L512) — `GET` (action)
    - [`getPrivateLinkResources`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1048) — `GET` (action)
    - [`getPrivateLinkResourcesSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2426) — `GET` (action)
    - [`getSitePhpErrorLogFlag`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1021) — `GET` (action)
    - [`getSitePhpErrorLogFlagSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2399) — `GET` (action)
    - [`getWebSiteContainerLogs`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L458) — `POST` (action)
    - [`getWebSiteContainerLogsSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1951) — `POST` (action)
    - [`isCloneable`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L670) — `POST` (action)
    - [`isCloneableSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2141) — `POST` (action)
    - [`list`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L184) — `GET` (list)
    - [`listApplicationSettings`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L255) — `POST` (action)
    - [`listApplicationSettingsSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1740) — `POST` (action)
    - [`listAzureStorageAccounts`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L309) — `POST` (action)
    - [`listAzureStorageAccountsSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1794) — `POST` (action)
    - [`listByResourceGroup`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1661) — `GET` (list)
    - [`listConnectionStrings`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L378) — `POST` (action)
    - [`listConnectionStringsSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1863) — `POST` (action)
    - [`listHistoryForWebApp`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1390) — `GET` (action)
    - [`listHostKeys`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L553) — `POST` (action)
    - [`listHostKeysSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2020) — `POST` (action)
    - [`listHybridConnections`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L642) — `GET` (action)
    - [`listHybridConnectionsSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2113) — `GET` (action)
    - [`listMetadata`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L405) — `POST` (action)
    - [`listMetadataSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1890) — `POST` (action)
    - [`listNetworkSecurityPerimeterConfigurations`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L757) — `GET` (action)
    - [`listPerfMonCounters`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1000) — `GET` (action)
    - [`listPerfMonCountersSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2378) — `GET` (action)
    - [`listPremierAddOns`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1034) — `GET` (action)
    - [`listPremierAddOnsSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2412) — `GET` (action)
    - [`listPublishingCredentials`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L417) — `POST` (action)
    - [`listPublishingCredentialsSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1902) — `POST` (action)
    - [`listPublishingProfileXmlWithSecrets`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1061) — `POST` (action)
    - [`listPublishingProfileXmlWithSecretsSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2439) — `POST` (action)
    - [`listRecommendedRulesForWebApp`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1419) — `GET` (action)
    - [`listRelayServiceConnections`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L656) — `GET` (action)
    - [`listRelayServiceConnectionsSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2127) — `GET` (action)
    - [`listSiteBackups`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L682) — `POST` (action)
    - [`listSiteBackupsSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2153) — `POST` (action)
    - [`listSitePushSettings`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L446) — `POST` (action)
    - [`listSitePushSettingsSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1939) — `POST` (action)
    - [`listSlotDifferencesFromProduction`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1169) — `POST` (action)
    - [`listSlotDifferencesSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2551) — `POST` (action)
    - [`listSnapshots`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1198) — `GET` (action)
    - [`listSnapshotsFromDRSecondary`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1212) — `GET` (action)
    - [`listSnapshotsFromDRSecondarySlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2594) — `GET` (action)
    - [`listSnapshotsSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2580) — `GET` (action)
    - [`listSyncFunctionTriggers`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L695) — `POST` (action)
    - [`listSyncFunctionTriggersSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2166) — `POST` (action)
    - [`listSyncStatus`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L565) — `POST` (action)
    - [`listSyncStatusSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2032) — `POST` (action)
    - [`listUsages`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1339) — `GET` (action)
    - [`listUsagesSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2721) — `GET` (action)
    - [`listWorkflowsConnections`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1374) — `POST` (action)
    - [`listWorkflowsConnectionsSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2757) — `POST` (action)
    - [`migrateMySql`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L743) — `POST` (action)
    - [`migrateStorage`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L719) — `PUT` (action)
    - [`refreshSiteSilos`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/SiteSilo.tsp#L86) — `POST` (action)
    - [`regenerateAccessKey`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1482) — `POST` (action)
    - [`resetAllFiltersForWebApp`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1463) — `POST` (action)
    - [`resetProductionSlotConfig`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1082) — `POST` (action)
    - [`resetSlotConfigurationSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2460) — `POST` (action)
    - [`restart`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1096) — `POST` (action)
    - [`restartSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2474) — `POST` (action)
    - [`restoreFromBackupBlob`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1124) — `POST` (action)
    - [`restoreFromBackupBlobSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2503) — `POST` (action)
    - [`restoreFromDeletedApp`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1139) — `POST` (action)
    - [`restoreFromDeletedAppSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2519) — `POST` (action)
    - [`restoreSnapshot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1154) — `POST` (action)
    - [`restoreSnapshotSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2535) — `POST` (action)
    - [`start`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1227) — `POST` (action)
    - [`startNetworkTrace`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1241) — `POST` (action)
    - [`startNetworkTraceSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2623) — `POST` (action)
    - [`startSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2609) — `POST` (action)
    - [`startWebSiteNetworkTrace`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L825) — `POST` (action)
    - [`startWebSiteNetworkTraceOperation`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L860) — `POST` (action)
    - [`startWebSiteNetworkTraceOperationSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2241) — `POST` (action)
    - [`startWebSiteNetworkTraceSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2206) — `POST` (action)
    - [`stop`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1284) — `POST` (action)
    - [`stopNetworkTrace`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1298) — `POST` (action)
    - [`stopNetworkTraceSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2679) — `POST` (action)
    - [`stopSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2665) — `POST` (action)
    - [`stopWebSiteNetworkTrace`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L901) — `POST` (action)
    - [`stopWebSiteNetworkTraceSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2282) — `POST` (action)
    - [`swapSlotSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2564) — `POST` (action)
    - [`swapSlotWithProduction`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1182) — `POST` (action)
    - [`syncFunctions`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L577) — `POST` (action)
    - [`syncFunctionsSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2044) — `POST` (action)
    - [`syncFunctionTriggers`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1327) — `POST` (action)
    - [`syncFunctionTriggersSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2709) — `POST` (action)
    - [`syncRepository`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1313) — `POST` (action)
    - [`syncRepositorySlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2695) — `POST` (action)
    - [`update`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L134) — `PATCH` (update)
    - [`updateApplicationSettings`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L240) — `PUT` (action)
    - [`updateApplicationSettingsSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1725) — `PUT` (action)
    - [`updateAuthSettings`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L267) — `PUT` (action)
    - [`updateAuthSettingsSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1752) — `PUT` (action)
    - [`updateAzureStorageAccounts`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L294) — `PUT` (action)
    - [`updateAzureStorageAccountsSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1779) — `PUT` (action)
    - [`updateBackupConfiguration`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L321) — `PUT` (action)
    - [`updateBackupConfigurationSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1806) — `PUT` (action)
    - [`updateConnectionStrings`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L363) — `PUT` (action)
    - [`updateConnectionStringsSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1848) — `PUT` (action)
    - [`updateMachineKey`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L707) — `POST` (action)
    - [`updateMetadata`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L390) — `PUT` (action)
    - [`updateMetadataSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1875) — `PUT` (action)
    - [`updateSitePushSettings`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L431) — `PUT` (action)
    - [`updateSitePushSettingsSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1924) — `PUT` (action)
    - [`validate`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1494) — `POST` (action)
- [`Microsoft.Web/sites/slots`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L14)
  - Scope: resource group scope
  - Resource instance path: `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Web/sites/{name}/slots/{slot}`
  - Operations:
    - [`analyzeCustomHostnameSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1678) — `GET` (action)
    - [`applySlotConfigurationSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1698) — `POST` (action)
    - [`backupSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1712) — `POST` (action)
    - [`createOrUpdateHostSecretSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2056) — `PUT` (action)
    - [`createOrUpdateSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1594) — `PUT` (createOrUpdate)
    - [`deleteBackupConfigurationSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1821) — `DELETE` (action)
    - [`deleteHostSecretSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2086) — `DELETE` (action)
    - [`deleteSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1631) — `DELETE` (delete)
    - [`deployWorkflowArtifactsSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2742) — `POST` (action)
    - [`discoverBackupSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1995) — `POST` (action)
    - [`generateNewSitePublishingPasswordSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2362) — `POST` (action)
    - [`getAuthSettingsSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1767) — `POST` (action)
    - [`getBackupConfigurationSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1836) — `POST` (action)
    - [`getContainerLogsZipSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1973) — `POST` (action)
    - [`getFunctionsAdminTokenSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2007) — `GET` (action)
    - [`getNetworkTraceOperationSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2178) — `GET` (action)
    - [`getNetworkTraceOperationSlotV2`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2316) — `GET` (action)
    - [`getNetworkTracesSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2298) — `GET` (action)
    - [`getNetworkTracesSlotV2`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2344) — `GET` (action)
    - [`getPrivateLinkResourcesSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2426) — `GET` (action)
    - [`getSitePhpErrorLogFlagSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2399) — `GET` (action)
    - [`getSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1584) — `GET` (read)
    - [`getWebSiteContainerLogsSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1951) — `POST` (action)
    - [`isCloneableSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2141) — `POST` (action)
    - [`listApplicationSettingsSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1740) — `POST` (action)
    - [`listAzureStorageAccountsSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1794) — `POST` (action)
    - [`listConnectionStringsSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1863) — `POST` (action)
    - [`listHostKeysSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2020) — `POST` (action)
    - [`listHybridConnectionsSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2113) — `GET` (action)
    - [`listMetadataSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1890) — `POST` (action)
    - [`listPerfMonCountersSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2378) — `GET` (action)
    - [`listPremierAddOnsSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2412) — `GET` (action)
    - [`listPublishingCredentialsSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1902) — `POST` (action)
    - [`listPublishingProfileXmlWithSecretsSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2439) — `POST` (action)
    - [`listRelayServiceConnectionsSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2127) — `GET` (action)
    - [`listSiteBackupsSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2153) — `POST` (action)
    - [`listSitePushSettingsSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1939) — `POST` (action)
    - [`listSlotDifferencesSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2551) — `POST` (action)
    - [`listSlots`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1576) — `GET` (list)
    - [`listSnapshotsFromDRSecondarySlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2594) — `GET` (action)
    - [`listSnapshotsSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2580) — `GET` (action)
    - [`listSyncFunctionTriggersSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2166) — `POST` (action)
    - [`listSyncStatusSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2032) — `POST` (action)
    - [`listUsagesSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2721) — `GET` (action)
    - [`listWorkflowsConnectionsSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2757) — `POST` (action)
    - [`resetSlotConfigurationSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2460) — `POST` (action)
    - [`restartSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2474) — `POST` (action)
    - [`restoreFromBackupBlobSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2503) — `POST` (action)
    - [`restoreFromDeletedAppSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2519) — `POST` (action)
    - [`restoreSnapshotSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2535) — `POST` (action)
    - [`startNetworkTraceSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2623) — `POST` (action)
    - [`startSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2609) — `POST` (action)
    - [`startWebSiteNetworkTraceOperationSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2241) — `POST` (action)
    - [`startWebSiteNetworkTraceSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2206) — `POST` (action)
    - [`stopNetworkTraceSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2679) — `POST` (action)
    - [`stopSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2665) — `POST` (action)
    - [`stopWebSiteNetworkTraceSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2282) — `POST` (action)
    - [`swapSlotSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2564) — `POST` (action)
    - [`syncFunctionsSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2044) — `POST` (action)
    - [`syncFunctionTriggersSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2709) — `POST` (action)
    - [`syncRepositorySlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2695) — `POST` (action)
    - [`updateApplicationSettingsSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1725) — `PUT` (action)
    - [`updateAuthSettingsSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1752) — `PUT` (action)
    - [`updateAzureStorageAccountsSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1779) — `PUT` (action)
    - [`updateBackupConfigurationSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1806) — `PUT` (action)
    - [`updateConnectionStringsSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1848) — `PUT` (action)
    - [`updateMetadataSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1875) — `PUT` (action)
    - [`updateSitePushSettingsSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1924) — `PUT` (action)
    - [`updateSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1611) — `PATCH` (update)

### MAR-DA93E38B0C4D3C92

**Operation:** [`Microsoft.Web.WebApps.listSnapshotsSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2587)  
**Location:** [`specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp:2587:3`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2587)  
**HTTP:** `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Web/sites/{name}/slots/{slot}/snapshots`  
**Diagnostic (warning, model-as-resource):** This GET operation looks like a resource operation. Use @armResourceList or the corresponding standard ARM resource operation template instead of an action or unregistered operation.  
**Correlation:** `matched`  
**Recommendation (correct-resource-operation-decorator):** Review whether this operation is intended to be a resource lifecycle or list operation. If so, use `@armResourceList` with the exact appropriate registered resource model, or use a matching standard ARM resource operation template. If it is genuinely an action, preserve its current route and HTTP verb and review whether the inferred resource shape is intentional; changing the verb is not an automatic fix. The suggested remediation has not been validated.

**Evidence:**

- The semantic operation resolves to `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Web/sites/{name}/slots/{slot}/snapshots`.
- The rule classified this operation as resource-shaped using decorators and parameter metadata. This is not proof of intended scope; classification requires review.
- The diagnostic reports HTTP verb `GET`.
- The rule recommends `@armResourceList` from the matched route and response shape.
- 2 resolved resource record(s) contain the exact semantic operation.

**Correlated resource records and operations:**

- [`Microsoft.Web/sites`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L14)
  - Scope: resource group scope
  - Resource instance path: `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Web/sites/{name}`
  - Operations:
    - [`analyzeCustomHostname`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L195) — `GET` (action)
    - [`analyzeCustomHostnameSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1678) — `GET` (action)
    - [`applySlotConfigToProduction`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L214) — `POST` (action)
    - [`applySlotConfigurationSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1698) — `POST` (action)
    - [`backup`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L228) — `POST` (action)
    - [`backupSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1712) — `POST` (action)
    - [`createOneDeployOperation`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L525) — `PUT` (action)
    - [`createOrUpdate`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L117) — `PUT` (createOrUpdate)
    - [`createOrUpdateHostSecret`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L589) — `PUT` (action)
    - [`createOrUpdateHostSecretSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2056) — `PUT` (action)
    - [`delete`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L153) — `DELETE` (delete)
    - [`deleteBackupConfiguration`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L336) — `DELETE` (action)
    - [`deleteBackupConfigurationSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1821) — `DELETE` (action)
    - [`deleteHostSecret`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L615) — `DELETE` (action)
    - [`deleteHostSecretSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2086) — `DELETE` (action)
    - [`deployWorkflowArtifacts`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1360) — `POST` (action)
    - [`deployWorkflowArtifactsSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2742) — `POST` (action)
    - [`disableAllForWebApp`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1448) — `POST` (action)
    - [`discoverBackup`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L500) — `POST` (action)
    - [`discoverBackupSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1995) — `POST` (action)
    - [`generateNewSitePublishingPassword`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L984) — `POST` (action)
    - [`generateNewSitePublishingPasswordSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2362) — `POST` (action)
    - [`get`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L107) — `GET` (read)
    - [`getAuthSettings`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L282) — `POST` (action)
    - [`getAuthSettingsSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1767) — `POST` (action)
    - [`getBackupConfiguration`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L351) — `POST` (action)
    - [`getBackupConfigurationSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1836) — `POST` (action)
    - [`getContainerLogsZip`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L479) — `POST` (action)
    - [`getContainerLogsZipSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1973) — `POST` (action)
    - [`getFunctionsAdminToken`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L540) — `GET` (action)
    - [`getFunctionsAdminTokenSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2007) — `GET` (action)
    - [`getNetworkSecurityPerimeterConfiguration`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L773) — `GET` (action)
    - [`getNetworkTraceOperation`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L797) — `GET` (action)
    - [`getNetworkTraceOperationSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2178) — `GET` (action)
    - [`getNetworkTraceOperationSlotV2`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2316) — `GET` (action)
    - [`getNetworkTraceOperationV2`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L936) — `GET` (action)
    - [`getNetworkTraces`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L917) — `GET` (action)
    - [`getNetworkTracesSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2298) — `GET` (action)
    - [`getNetworkTracesSlotV2`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2344) — `GET` (action)
    - [`getNetworkTracesV2`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L964) — `GET` (action)
    - [`getOneDeployStatus`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L512) — `GET` (action)
    - [`getPrivateLinkResources`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1048) — `GET` (action)
    - [`getPrivateLinkResourcesSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2426) — `GET` (action)
    - [`getSitePhpErrorLogFlag`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1021) — `GET` (action)
    - [`getSitePhpErrorLogFlagSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2399) — `GET` (action)
    - [`getWebSiteContainerLogs`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L458) — `POST` (action)
    - [`getWebSiteContainerLogsSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1951) — `POST` (action)
    - [`isCloneable`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L670) — `POST` (action)
    - [`isCloneableSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2141) — `POST` (action)
    - [`list`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L184) — `GET` (list)
    - [`listApplicationSettings`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L255) — `POST` (action)
    - [`listApplicationSettingsSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1740) — `POST` (action)
    - [`listAzureStorageAccounts`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L309) — `POST` (action)
    - [`listAzureStorageAccountsSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1794) — `POST` (action)
    - [`listByResourceGroup`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1661) — `GET` (list)
    - [`listConnectionStrings`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L378) — `POST` (action)
    - [`listConnectionStringsSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1863) — `POST` (action)
    - [`listHistoryForWebApp`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1390) — `GET` (action)
    - [`listHostKeys`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L553) — `POST` (action)
    - [`listHostKeysSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2020) — `POST` (action)
    - [`listHybridConnections`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L642) — `GET` (action)
    - [`listHybridConnectionsSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2113) — `GET` (action)
    - [`listMetadata`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L405) — `POST` (action)
    - [`listMetadataSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1890) — `POST` (action)
    - [`listNetworkSecurityPerimeterConfigurations`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L757) — `GET` (action)
    - [`listPerfMonCounters`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1000) — `GET` (action)
    - [`listPerfMonCountersSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2378) — `GET` (action)
    - [`listPremierAddOns`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1034) — `GET` (action)
    - [`listPremierAddOnsSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2412) — `GET` (action)
    - [`listPublishingCredentials`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L417) — `POST` (action)
    - [`listPublishingCredentialsSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1902) — `POST` (action)
    - [`listPublishingProfileXmlWithSecrets`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1061) — `POST` (action)
    - [`listPublishingProfileXmlWithSecretsSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2439) — `POST` (action)
    - [`listRecommendedRulesForWebApp`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1419) — `GET` (action)
    - [`listRelayServiceConnections`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L656) — `GET` (action)
    - [`listRelayServiceConnectionsSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2127) — `GET` (action)
    - [`listSiteBackups`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L682) — `POST` (action)
    - [`listSiteBackupsSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2153) — `POST` (action)
    - [`listSitePushSettings`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L446) — `POST` (action)
    - [`listSitePushSettingsSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1939) — `POST` (action)
    - [`listSlotDifferencesFromProduction`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1169) — `POST` (action)
    - [`listSlotDifferencesSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2551) — `POST` (action)
    - [`listSnapshots`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1198) — `GET` (action)
    - [`listSnapshotsFromDRSecondary`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1212) — `GET` (action)
    - [`listSnapshotsFromDRSecondarySlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2594) — `GET` (action)
    - [`listSnapshotsSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2580) — `GET` (action)
    - [`listSyncFunctionTriggers`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L695) — `POST` (action)
    - [`listSyncFunctionTriggersSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2166) — `POST` (action)
    - [`listSyncStatus`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L565) — `POST` (action)
    - [`listSyncStatusSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2032) — `POST` (action)
    - [`listUsages`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1339) — `GET` (action)
    - [`listUsagesSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2721) — `GET` (action)
    - [`listWorkflowsConnections`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1374) — `POST` (action)
    - [`listWorkflowsConnectionsSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2757) — `POST` (action)
    - [`migrateMySql`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L743) — `POST` (action)
    - [`migrateStorage`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L719) — `PUT` (action)
    - [`refreshSiteSilos`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/SiteSilo.tsp#L86) — `POST` (action)
    - [`regenerateAccessKey`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1482) — `POST` (action)
    - [`resetAllFiltersForWebApp`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1463) — `POST` (action)
    - [`resetProductionSlotConfig`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1082) — `POST` (action)
    - [`resetSlotConfigurationSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2460) — `POST` (action)
    - [`restart`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1096) — `POST` (action)
    - [`restartSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2474) — `POST` (action)
    - [`restoreFromBackupBlob`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1124) — `POST` (action)
    - [`restoreFromBackupBlobSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2503) — `POST` (action)
    - [`restoreFromDeletedApp`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1139) — `POST` (action)
    - [`restoreFromDeletedAppSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2519) — `POST` (action)
    - [`restoreSnapshot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1154) — `POST` (action)
    - [`restoreSnapshotSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2535) — `POST` (action)
    - [`start`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1227) — `POST` (action)
    - [`startNetworkTrace`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1241) — `POST` (action)
    - [`startNetworkTraceSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2623) — `POST` (action)
    - [`startSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2609) — `POST` (action)
    - [`startWebSiteNetworkTrace`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L825) — `POST` (action)
    - [`startWebSiteNetworkTraceOperation`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L860) — `POST` (action)
    - [`startWebSiteNetworkTraceOperationSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2241) — `POST` (action)
    - [`startWebSiteNetworkTraceSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2206) — `POST` (action)
    - [`stop`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1284) — `POST` (action)
    - [`stopNetworkTrace`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1298) — `POST` (action)
    - [`stopNetworkTraceSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2679) — `POST` (action)
    - [`stopSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2665) — `POST` (action)
    - [`stopWebSiteNetworkTrace`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L901) — `POST` (action)
    - [`stopWebSiteNetworkTraceSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2282) — `POST` (action)
    - [`swapSlotSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2564) — `POST` (action)
    - [`swapSlotWithProduction`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1182) — `POST` (action)
    - [`syncFunctions`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L577) — `POST` (action)
    - [`syncFunctionsSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2044) — `POST` (action)
    - [`syncFunctionTriggers`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1327) — `POST` (action)
    - [`syncFunctionTriggersSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2709) — `POST` (action)
    - [`syncRepository`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1313) — `POST` (action)
    - [`syncRepositorySlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2695) — `POST` (action)
    - [`update`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L134) — `PATCH` (update)
    - [`updateApplicationSettings`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L240) — `PUT` (action)
    - [`updateApplicationSettingsSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1725) — `PUT` (action)
    - [`updateAuthSettings`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L267) — `PUT` (action)
    - [`updateAuthSettingsSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1752) — `PUT` (action)
    - [`updateAzureStorageAccounts`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L294) — `PUT` (action)
    - [`updateAzureStorageAccountsSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1779) — `PUT` (action)
    - [`updateBackupConfiguration`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L321) — `PUT` (action)
    - [`updateBackupConfigurationSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1806) — `PUT` (action)
    - [`updateConnectionStrings`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L363) — `PUT` (action)
    - [`updateConnectionStringsSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1848) — `PUT` (action)
    - [`updateMachineKey`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L707) — `POST` (action)
    - [`updateMetadata`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L390) — `PUT` (action)
    - [`updateMetadataSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1875) — `PUT` (action)
    - [`updateSitePushSettings`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L431) — `PUT` (action)
    - [`updateSitePushSettingsSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1924) — `PUT` (action)
    - [`validate`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1494) — `POST` (action)
- [`Microsoft.Web/sites/slots`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L14)
  - Scope: resource group scope
  - Resource instance path: `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Web/sites/{name}/slots/{slot}`
  - Operations:
    - [`analyzeCustomHostnameSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1678) — `GET` (action)
    - [`applySlotConfigurationSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1698) — `POST` (action)
    - [`backupSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1712) — `POST` (action)
    - [`createOrUpdateHostSecretSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2056) — `PUT` (action)
    - [`createOrUpdateSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1594) — `PUT` (createOrUpdate)
    - [`deleteBackupConfigurationSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1821) — `DELETE` (action)
    - [`deleteHostSecretSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2086) — `DELETE` (action)
    - [`deleteSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1631) — `DELETE` (delete)
    - [`deployWorkflowArtifactsSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2742) — `POST` (action)
    - [`discoverBackupSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1995) — `POST` (action)
    - [`generateNewSitePublishingPasswordSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2362) — `POST` (action)
    - [`getAuthSettingsSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1767) — `POST` (action)
    - [`getBackupConfigurationSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1836) — `POST` (action)
    - [`getContainerLogsZipSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1973) — `POST` (action)
    - [`getFunctionsAdminTokenSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2007) — `GET` (action)
    - [`getNetworkTraceOperationSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2178) — `GET` (action)
    - [`getNetworkTraceOperationSlotV2`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2316) — `GET` (action)
    - [`getNetworkTracesSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2298) — `GET` (action)
    - [`getNetworkTracesSlotV2`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2344) — `GET` (action)
    - [`getPrivateLinkResourcesSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2426) — `GET` (action)
    - [`getSitePhpErrorLogFlagSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2399) — `GET` (action)
    - [`getSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1584) — `GET` (read)
    - [`getWebSiteContainerLogsSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1951) — `POST` (action)
    - [`isCloneableSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2141) — `POST` (action)
    - [`listApplicationSettingsSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1740) — `POST` (action)
    - [`listAzureStorageAccountsSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1794) — `POST` (action)
    - [`listConnectionStringsSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1863) — `POST` (action)
    - [`listHostKeysSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2020) — `POST` (action)
    - [`listHybridConnectionsSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2113) — `GET` (action)
    - [`listMetadataSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1890) — `POST` (action)
    - [`listPerfMonCountersSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2378) — `GET` (action)
    - [`listPremierAddOnsSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2412) — `GET` (action)
    - [`listPublishingCredentialsSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1902) — `POST` (action)
    - [`listPublishingProfileXmlWithSecretsSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2439) — `POST` (action)
    - [`listRelayServiceConnectionsSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2127) — `GET` (action)
    - [`listSiteBackupsSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2153) — `POST` (action)
    - [`listSitePushSettingsSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1939) — `POST` (action)
    - [`listSlotDifferencesSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2551) — `POST` (action)
    - [`listSlots`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1576) — `GET` (list)
    - [`listSnapshotsFromDRSecondarySlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2594) — `GET` (action)
    - [`listSnapshotsSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2580) — `GET` (action)
    - [`listSyncFunctionTriggersSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2166) — `POST` (action)
    - [`listSyncStatusSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2032) — `POST` (action)
    - [`listUsagesSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2721) — `GET` (action)
    - [`listWorkflowsConnectionsSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2757) — `POST` (action)
    - [`resetSlotConfigurationSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2460) — `POST` (action)
    - [`restartSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2474) — `POST` (action)
    - [`restoreFromBackupBlobSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2503) — `POST` (action)
    - [`restoreFromDeletedAppSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2519) — `POST` (action)
    - [`restoreSnapshotSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2535) — `POST` (action)
    - [`startNetworkTraceSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2623) — `POST` (action)
    - [`startSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2609) — `POST` (action)
    - [`startWebSiteNetworkTraceOperationSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2241) — `POST` (action)
    - [`startWebSiteNetworkTraceSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2206) — `POST` (action)
    - [`stopNetworkTraceSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2679) — `POST` (action)
    - [`stopSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2665) — `POST` (action)
    - [`stopWebSiteNetworkTraceSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2282) — `POST` (action)
    - [`swapSlotSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2564) — `POST` (action)
    - [`syncFunctionsSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2044) — `POST` (action)
    - [`syncFunctionTriggersSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2709) — `POST` (action)
    - [`syncRepositorySlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2695) — `POST` (action)
    - [`updateApplicationSettingsSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1725) — `PUT` (action)
    - [`updateAuthSettingsSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1752) — `PUT` (action)
    - [`updateAzureStorageAccountsSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1779) — `PUT` (action)
    - [`updateBackupConfigurationSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1806) — `PUT` (action)
    - [`updateConnectionStringsSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1848) — `PUT` (action)
    - [`updateMetadataSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1875) — `PUT` (action)
    - [`updateSitePushSettingsSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1924) — `PUT` (action)
    - [`updateSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1611) — `PATCH` (update)

### MAR-BE6FCF1F4E6061BA

**Operation:** [`Microsoft.Web.WebApps.listSnapshotsFromDRSecondarySlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2602)  
**Location:** [`specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp:2602:3`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2602)  
**HTTP:** `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Web/sites/{name}/slots/{slot}/snapshotsdr`  
**Diagnostic (warning, model-as-resource):** This GET operation looks like a resource operation. Use @armResourceList or the corresponding standard ARM resource operation template instead of an action or unregistered operation.  
**Correlation:** `matched`  
**Recommendation (correct-resource-operation-decorator):** Review whether this operation is intended to be a resource lifecycle or list operation. If so, use `@armResourceList` with the exact appropriate registered resource model, or use a matching standard ARM resource operation template. If it is genuinely an action, preserve its current route and HTTP verb and review whether the inferred resource shape is intentional; changing the verb is not an automatic fix. The suggested remediation has not been validated.

**Evidence:**

- The semantic operation resolves to `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Web/sites/{name}/slots/{slot}/snapshotsdr`.
- The rule classified this operation as resource-shaped using decorators and parameter metadata. This is not proof of intended scope; classification requires review.
- The diagnostic reports HTTP verb `GET`.
- The rule recommends `@armResourceList` from the matched route and response shape.
- 2 resolved resource record(s) contain the exact semantic operation.

**Correlated resource records and operations:**

- [`Microsoft.Web/sites`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L14)
  - Scope: resource group scope
  - Resource instance path: `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Web/sites/{name}`
  - Operations:
    - [`analyzeCustomHostname`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L195) — `GET` (action)
    - [`analyzeCustomHostnameSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1678) — `GET` (action)
    - [`applySlotConfigToProduction`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L214) — `POST` (action)
    - [`applySlotConfigurationSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1698) — `POST` (action)
    - [`backup`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L228) — `POST` (action)
    - [`backupSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1712) — `POST` (action)
    - [`createOneDeployOperation`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L525) — `PUT` (action)
    - [`createOrUpdate`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L117) — `PUT` (createOrUpdate)
    - [`createOrUpdateHostSecret`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L589) — `PUT` (action)
    - [`createOrUpdateHostSecretSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2056) — `PUT` (action)
    - [`delete`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L153) — `DELETE` (delete)
    - [`deleteBackupConfiguration`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L336) — `DELETE` (action)
    - [`deleteBackupConfigurationSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1821) — `DELETE` (action)
    - [`deleteHostSecret`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L615) — `DELETE` (action)
    - [`deleteHostSecretSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2086) — `DELETE` (action)
    - [`deployWorkflowArtifacts`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1360) — `POST` (action)
    - [`deployWorkflowArtifactsSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2742) — `POST` (action)
    - [`disableAllForWebApp`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1448) — `POST` (action)
    - [`discoverBackup`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L500) — `POST` (action)
    - [`discoverBackupSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1995) — `POST` (action)
    - [`generateNewSitePublishingPassword`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L984) — `POST` (action)
    - [`generateNewSitePublishingPasswordSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2362) — `POST` (action)
    - [`get`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L107) — `GET` (read)
    - [`getAuthSettings`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L282) — `POST` (action)
    - [`getAuthSettingsSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1767) — `POST` (action)
    - [`getBackupConfiguration`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L351) — `POST` (action)
    - [`getBackupConfigurationSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1836) — `POST` (action)
    - [`getContainerLogsZip`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L479) — `POST` (action)
    - [`getContainerLogsZipSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1973) — `POST` (action)
    - [`getFunctionsAdminToken`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L540) — `GET` (action)
    - [`getFunctionsAdminTokenSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2007) — `GET` (action)
    - [`getNetworkSecurityPerimeterConfiguration`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L773) — `GET` (action)
    - [`getNetworkTraceOperation`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L797) — `GET` (action)
    - [`getNetworkTraceOperationSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2178) — `GET` (action)
    - [`getNetworkTraceOperationSlotV2`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2316) — `GET` (action)
    - [`getNetworkTraceOperationV2`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L936) — `GET` (action)
    - [`getNetworkTraces`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L917) — `GET` (action)
    - [`getNetworkTracesSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2298) — `GET` (action)
    - [`getNetworkTracesSlotV2`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2344) — `GET` (action)
    - [`getNetworkTracesV2`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L964) — `GET` (action)
    - [`getOneDeployStatus`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L512) — `GET` (action)
    - [`getPrivateLinkResources`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1048) — `GET` (action)
    - [`getPrivateLinkResourcesSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2426) — `GET` (action)
    - [`getSitePhpErrorLogFlag`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1021) — `GET` (action)
    - [`getSitePhpErrorLogFlagSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2399) — `GET` (action)
    - [`getWebSiteContainerLogs`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L458) — `POST` (action)
    - [`getWebSiteContainerLogsSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1951) — `POST` (action)
    - [`isCloneable`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L670) — `POST` (action)
    - [`isCloneableSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2141) — `POST` (action)
    - [`list`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L184) — `GET` (list)
    - [`listApplicationSettings`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L255) — `POST` (action)
    - [`listApplicationSettingsSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1740) — `POST` (action)
    - [`listAzureStorageAccounts`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L309) — `POST` (action)
    - [`listAzureStorageAccountsSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1794) — `POST` (action)
    - [`listByResourceGroup`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1661) — `GET` (list)
    - [`listConnectionStrings`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L378) — `POST` (action)
    - [`listConnectionStringsSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1863) — `POST` (action)
    - [`listHistoryForWebApp`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1390) — `GET` (action)
    - [`listHostKeys`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L553) — `POST` (action)
    - [`listHostKeysSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2020) — `POST` (action)
    - [`listHybridConnections`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L642) — `GET` (action)
    - [`listHybridConnectionsSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2113) — `GET` (action)
    - [`listMetadata`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L405) — `POST` (action)
    - [`listMetadataSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1890) — `POST` (action)
    - [`listNetworkSecurityPerimeterConfigurations`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L757) — `GET` (action)
    - [`listPerfMonCounters`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1000) — `GET` (action)
    - [`listPerfMonCountersSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2378) — `GET` (action)
    - [`listPremierAddOns`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1034) — `GET` (action)
    - [`listPremierAddOnsSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2412) — `GET` (action)
    - [`listPublishingCredentials`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L417) — `POST` (action)
    - [`listPublishingCredentialsSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1902) — `POST` (action)
    - [`listPublishingProfileXmlWithSecrets`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1061) — `POST` (action)
    - [`listPublishingProfileXmlWithSecretsSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2439) — `POST` (action)
    - [`listRecommendedRulesForWebApp`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1419) — `GET` (action)
    - [`listRelayServiceConnections`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L656) — `GET` (action)
    - [`listRelayServiceConnectionsSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2127) — `GET` (action)
    - [`listSiteBackups`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L682) — `POST` (action)
    - [`listSiteBackupsSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2153) — `POST` (action)
    - [`listSitePushSettings`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L446) — `POST` (action)
    - [`listSitePushSettingsSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1939) — `POST` (action)
    - [`listSlotDifferencesFromProduction`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1169) — `POST` (action)
    - [`listSlotDifferencesSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2551) — `POST` (action)
    - [`listSnapshots`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1198) — `GET` (action)
    - [`listSnapshotsFromDRSecondary`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1212) — `GET` (action)
    - [`listSnapshotsFromDRSecondarySlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2594) — `GET` (action)
    - [`listSnapshotsSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2580) — `GET` (action)
    - [`listSyncFunctionTriggers`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L695) — `POST` (action)
    - [`listSyncFunctionTriggersSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2166) — `POST` (action)
    - [`listSyncStatus`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L565) — `POST` (action)
    - [`listSyncStatusSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2032) — `POST` (action)
    - [`listUsages`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1339) — `GET` (action)
    - [`listUsagesSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2721) — `GET` (action)
    - [`listWorkflowsConnections`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1374) — `POST` (action)
    - [`listWorkflowsConnectionsSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2757) — `POST` (action)
    - [`migrateMySql`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L743) — `POST` (action)
    - [`migrateStorage`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L719) — `PUT` (action)
    - [`refreshSiteSilos`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/SiteSilo.tsp#L86) — `POST` (action)
    - [`regenerateAccessKey`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1482) — `POST` (action)
    - [`resetAllFiltersForWebApp`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1463) — `POST` (action)
    - [`resetProductionSlotConfig`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1082) — `POST` (action)
    - [`resetSlotConfigurationSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2460) — `POST` (action)
    - [`restart`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1096) — `POST` (action)
    - [`restartSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2474) — `POST` (action)
    - [`restoreFromBackupBlob`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1124) — `POST` (action)
    - [`restoreFromBackupBlobSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2503) — `POST` (action)
    - [`restoreFromDeletedApp`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1139) — `POST` (action)
    - [`restoreFromDeletedAppSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2519) — `POST` (action)
    - [`restoreSnapshot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1154) — `POST` (action)
    - [`restoreSnapshotSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2535) — `POST` (action)
    - [`start`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1227) — `POST` (action)
    - [`startNetworkTrace`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1241) — `POST` (action)
    - [`startNetworkTraceSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2623) — `POST` (action)
    - [`startSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2609) — `POST` (action)
    - [`startWebSiteNetworkTrace`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L825) — `POST` (action)
    - [`startWebSiteNetworkTraceOperation`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L860) — `POST` (action)
    - [`startWebSiteNetworkTraceOperationSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2241) — `POST` (action)
    - [`startWebSiteNetworkTraceSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2206) — `POST` (action)
    - [`stop`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1284) — `POST` (action)
    - [`stopNetworkTrace`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1298) — `POST` (action)
    - [`stopNetworkTraceSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2679) — `POST` (action)
    - [`stopSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2665) — `POST` (action)
    - [`stopWebSiteNetworkTrace`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L901) — `POST` (action)
    - [`stopWebSiteNetworkTraceSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2282) — `POST` (action)
    - [`swapSlotSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2564) — `POST` (action)
    - [`swapSlotWithProduction`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1182) — `POST` (action)
    - [`syncFunctions`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L577) — `POST` (action)
    - [`syncFunctionsSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2044) — `POST` (action)
    - [`syncFunctionTriggers`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1327) — `POST` (action)
    - [`syncFunctionTriggersSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2709) — `POST` (action)
    - [`syncRepository`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1313) — `POST` (action)
    - [`syncRepositorySlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2695) — `POST` (action)
    - [`update`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L134) — `PATCH` (update)
    - [`updateApplicationSettings`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L240) — `PUT` (action)
    - [`updateApplicationSettingsSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1725) — `PUT` (action)
    - [`updateAuthSettings`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L267) — `PUT` (action)
    - [`updateAuthSettingsSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1752) — `PUT` (action)
    - [`updateAzureStorageAccounts`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L294) — `PUT` (action)
    - [`updateAzureStorageAccountsSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1779) — `PUT` (action)
    - [`updateBackupConfiguration`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L321) — `PUT` (action)
    - [`updateBackupConfigurationSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1806) — `PUT` (action)
    - [`updateConnectionStrings`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L363) — `PUT` (action)
    - [`updateConnectionStringsSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1848) — `PUT` (action)
    - [`updateMachineKey`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L707) — `POST` (action)
    - [`updateMetadata`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L390) — `PUT` (action)
    - [`updateMetadataSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1875) — `PUT` (action)
    - [`updateSitePushSettings`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L431) — `PUT` (action)
    - [`updateSitePushSettingsSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1924) — `PUT` (action)
    - [`validate`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1494) — `POST` (action)
- [`Microsoft.Web/sites/slots`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L14)
  - Scope: resource group scope
  - Resource instance path: `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Web/sites/{name}/slots/{slot}`
  - Operations:
    - [`analyzeCustomHostnameSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1678) — `GET` (action)
    - [`applySlotConfigurationSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1698) — `POST` (action)
    - [`backupSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1712) — `POST` (action)
    - [`createOrUpdateHostSecretSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2056) — `PUT` (action)
    - [`createOrUpdateSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1594) — `PUT` (createOrUpdate)
    - [`deleteBackupConfigurationSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1821) — `DELETE` (action)
    - [`deleteHostSecretSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2086) — `DELETE` (action)
    - [`deleteSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1631) — `DELETE` (delete)
    - [`deployWorkflowArtifactsSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2742) — `POST` (action)
    - [`discoverBackupSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1995) — `POST` (action)
    - [`generateNewSitePublishingPasswordSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2362) — `POST` (action)
    - [`getAuthSettingsSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1767) — `POST` (action)
    - [`getBackupConfigurationSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1836) — `POST` (action)
    - [`getContainerLogsZipSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1973) — `POST` (action)
    - [`getFunctionsAdminTokenSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2007) — `GET` (action)
    - [`getNetworkTraceOperationSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2178) — `GET` (action)
    - [`getNetworkTraceOperationSlotV2`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2316) — `GET` (action)
    - [`getNetworkTracesSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2298) — `GET` (action)
    - [`getNetworkTracesSlotV2`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2344) — `GET` (action)
    - [`getPrivateLinkResourcesSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2426) — `GET` (action)
    - [`getSitePhpErrorLogFlagSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2399) — `GET` (action)
    - [`getSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1584) — `GET` (read)
    - [`getWebSiteContainerLogsSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1951) — `POST` (action)
    - [`isCloneableSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2141) — `POST` (action)
    - [`listApplicationSettingsSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1740) — `POST` (action)
    - [`listAzureStorageAccountsSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1794) — `POST` (action)
    - [`listConnectionStringsSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1863) — `POST` (action)
    - [`listHostKeysSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2020) — `POST` (action)
    - [`listHybridConnectionsSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2113) — `GET` (action)
    - [`listMetadataSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1890) — `POST` (action)
    - [`listPerfMonCountersSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2378) — `GET` (action)
    - [`listPremierAddOnsSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2412) — `GET` (action)
    - [`listPublishingCredentialsSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1902) — `POST` (action)
    - [`listPublishingProfileXmlWithSecretsSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2439) — `POST` (action)
    - [`listRelayServiceConnectionsSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2127) — `GET` (action)
    - [`listSiteBackupsSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2153) — `POST` (action)
    - [`listSitePushSettingsSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1939) — `POST` (action)
    - [`listSlotDifferencesSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2551) — `POST` (action)
    - [`listSlots`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1576) — `GET` (list)
    - [`listSnapshotsFromDRSecondarySlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2594) — `GET` (action)
    - [`listSnapshotsSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2580) — `GET` (action)
    - [`listSyncFunctionTriggersSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2166) — `POST` (action)
    - [`listSyncStatusSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2032) — `POST` (action)
    - [`listUsagesSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2721) — `GET` (action)
    - [`listWorkflowsConnectionsSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2757) — `POST` (action)
    - [`resetSlotConfigurationSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2460) — `POST` (action)
    - [`restartSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2474) — `POST` (action)
    - [`restoreFromBackupBlobSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2503) — `POST` (action)
    - [`restoreFromDeletedAppSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2519) — `POST` (action)
    - [`restoreSnapshotSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2535) — `POST` (action)
    - [`startNetworkTraceSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2623) — `POST` (action)
    - [`startSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2609) — `POST` (action)
    - [`startWebSiteNetworkTraceOperationSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2241) — `POST` (action)
    - [`startWebSiteNetworkTraceSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2206) — `POST` (action)
    - [`stopNetworkTraceSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2679) — `POST` (action)
    - [`stopSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2665) — `POST` (action)
    - [`stopWebSiteNetworkTraceSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2282) — `POST` (action)
    - [`swapSlotSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2564) — `POST` (action)
    - [`syncFunctionsSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2044) — `POST` (action)
    - [`syncFunctionTriggersSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2709) — `POST` (action)
    - [`syncRepositorySlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2695) — `POST` (action)
    - [`updateApplicationSettingsSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1725) — `PUT` (action)
    - [`updateAuthSettingsSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1752) — `PUT` (action)
    - [`updateAzureStorageAccountsSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1779) — `PUT` (action)
    - [`updateBackupConfigurationSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1806) — `PUT` (action)
    - [`updateConnectionStringsSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1848) — `PUT` (action)
    - [`updateMetadataSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1875) — `PUT` (action)
    - [`updateSitePushSettingsSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1924) — `PUT` (action)
    - [`updateSlot`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1611) — `PATCH` (update)

### MAR-D3C64EB9ADB5B85D

**Operation:** [`Microsoft.Web.StaticSiteARMResources.deleteStaticSiteUser`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/StaticSiteARMResource.tsp#L170)  
**Location:** [`specification/web/resource-manager/Microsoft.Web/AppService/StaticSiteARMResource.tsp:170:3`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/StaticSiteARMResource.tsp#L170)  
**HTTP:** `DELETE /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Web/staticSites/{name}/authproviders/{authprovider}/users/{userid}`  
**Diagnostic (warning, model-as-resource):** This DELETE operation looks like a resource operation. Use @armResourceDelete or the corresponding standard ARM resource operation template instead of an action or unregistered operation.  
**Correlation:** `matched`  
**Recommendation (correct-resource-operation-decorator):** Review whether this operation is intended to be a resource lifecycle or list operation. If so, use `@armResourceDelete` with the exact appropriate registered resource model, or use a matching standard ARM resource operation template. If it is genuinely an action, preserve its current route and HTTP verb and review whether the inferred resource shape is intentional; changing the verb is not an automatic fix. The suggested remediation has not been validated.

**Evidence:**

- The semantic operation resolves to `DELETE /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Web/staticSites/{name}/authproviders/{authprovider}/users/{userid}`.
- The rule classified this operation as resource-shaped using decorators and parameter metadata. This is not proof of intended scope; classification requires review.
- The diagnostic reports HTTP verb `DELETE`.
- The rule recommends `@armResourceDelete` from the matched route and response shape.
- 1 resolved resource record(s) contain the exact semantic operation.

**Correlated resource records and operations:**

- [`Microsoft.Web/staticSites`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/StaticSiteARMResource.tsp#L13)
  - Scope: resource group scope
  - Resource instance path: `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Web/staticSites/{name}`
  - Operations:
    - [`createOrUpdateStaticSite`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/StaticSiteARMResource.tsp#L75) — `PUT` (createOrUpdate)
    - [`createOrUpdateStaticSiteAppSettings`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/StaticSiteARMResource.tsp#L211) — `PUT` (action)
    - [`createOrUpdateStaticSiteFunctionAppSettings`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/StaticSiteARMResource.tsp#L226) — `PUT` (action)
    - [`createUserRolesInvitationLink`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/StaticSiteARMResource.tsp#L241) — `POST` (action)
    - [`createZipDeploymentForStaticSite`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/StaticSiteARMResource.tsp#L372) — `POST` (action)
    - [`deleteStaticSite`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/StaticSiteARMResource.tsp#L112) — `DELETE` (delete)
    - [`deleteStaticSiteUser`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/StaticSiteARMResource.tsp#L164) — `DELETE` (action)
    - [`detachStaticSite`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/StaticSiteARMResource.tsp#L253) — `POST` (action)
    - [`getDatabaseConnectionsWithDetails`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/StaticSiteARMResource.tsp#L359) — `POST` (action)
    - [`getPrivateLinkResources`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/StaticSiteARMResource.tsp#L331) — `GET` (action)
    - [`getStaticSite`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/StaticSiteARMResource.tsp#L66) — `GET` (read)
    - [`getStaticSitesByResourceGroup`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/StaticSiteARMResource.tsp#L123) — `GET` (list)
    - [`list`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/StaticSiteARMResource.tsp#L133) — `GET` (list)
    - [`listStaticSiteAppSettings`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/StaticSiteARMResource.tsp#L283) — `POST` (action)
    - [`listStaticSiteConfiguredRoles`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/StaticSiteARMResource.tsp#L295) — `POST` (action)
    - [`listStaticSiteFunctionAppSettings`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/StaticSiteARMResource.tsp#L307) — `POST` (action)
    - [`listStaticSiteFunctions`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/StaticSiteARMResource.tsp#L269) — `GET` (action)
    - [`listStaticSiteSecrets`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/StaticSiteARMResource.tsp#L319) — `POST` (action)
    - [`listStaticSiteUsers`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/StaticSiteARMResource.tsp#L143) — `POST` (action)
    - [`resetStaticSiteApiKey`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/StaticSiteARMResource.tsp#L344) — `POST` (action)
    - [`updateStaticSite`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/StaticSiteARMResource.tsp#L92) — `PATCH` (update)
    - [`updateStaticSiteUser`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/StaticSiteARMResource.tsp#L188) — `PATCH` (action)

### MAR-16679281B3439F1C

**Operation:** [`Microsoft.Web.StaticSiteARMResources.updateStaticSiteUser`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/StaticSiteARMResource.tsp#L195)  
**Location:** [`specification/web/resource-manager/Microsoft.Web/AppService/StaticSiteARMResource.tsp:195:3`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/StaticSiteARMResource.tsp#L195)  
**HTTP:** `PATCH /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Web/staticSites/{name}/authproviders/{authprovider}/users/{userid}`  
**Diagnostic (warning, model-as-resource):** This PATCH operation looks like a resource operation. Use @armResourceUpdate or the corresponding standard ARM resource operation template instead of an action or unregistered operation.  
**Correlation:** `matched`  
**Recommendation (correct-resource-operation-decorator):** Review whether this operation is intended to be a resource lifecycle or list operation. If so, use `@armResourceUpdate` with the exact appropriate registered resource model, or use a matching standard ARM resource operation template. If it is genuinely an action, preserve its current route and HTTP verb and review whether the inferred resource shape is intentional; changing the verb is not an automatic fix. The suggested remediation has not been validated.

**Evidence:**

- The semantic operation resolves to `PATCH /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Web/staticSites/{name}/authproviders/{authprovider}/users/{userid}`.
- The rule classified this operation as resource-shaped using decorators and parameter metadata. This is not proof of intended scope; classification requires review.
- The diagnostic reports HTTP verb `PATCH`.
- The rule recommends `@armResourceUpdate` from the matched route and response shape.
- 1 resolved resource record(s) contain the exact semantic operation.

**Correlated resource records and operations:**

- [`Microsoft.Web/staticSites`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/StaticSiteARMResource.tsp#L13)
  - Scope: resource group scope
  - Resource instance path: `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Web/staticSites/{name}`
  - Operations:
    - [`createOrUpdateStaticSite`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/StaticSiteARMResource.tsp#L75) — `PUT` (createOrUpdate)
    - [`createOrUpdateStaticSiteAppSettings`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/StaticSiteARMResource.tsp#L211) — `PUT` (action)
    - [`createOrUpdateStaticSiteFunctionAppSettings`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/StaticSiteARMResource.tsp#L226) — `PUT` (action)
    - [`createUserRolesInvitationLink`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/StaticSiteARMResource.tsp#L241) — `POST` (action)
    - [`createZipDeploymentForStaticSite`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/StaticSiteARMResource.tsp#L372) — `POST` (action)
    - [`deleteStaticSite`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/StaticSiteARMResource.tsp#L112) — `DELETE` (delete)
    - [`deleteStaticSiteUser`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/StaticSiteARMResource.tsp#L164) — `DELETE` (action)
    - [`detachStaticSite`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/StaticSiteARMResource.tsp#L253) — `POST` (action)
    - [`getDatabaseConnectionsWithDetails`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/StaticSiteARMResource.tsp#L359) — `POST` (action)
    - [`getPrivateLinkResources`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/StaticSiteARMResource.tsp#L331) — `GET` (action)
    - [`getStaticSite`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/StaticSiteARMResource.tsp#L66) — `GET` (read)
    - [`getStaticSitesByResourceGroup`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/StaticSiteARMResource.tsp#L123) — `GET` (list)
    - [`list`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/StaticSiteARMResource.tsp#L133) — `GET` (list)
    - [`listStaticSiteAppSettings`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/StaticSiteARMResource.tsp#L283) — `POST` (action)
    - [`listStaticSiteConfiguredRoles`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/StaticSiteARMResource.tsp#L295) — `POST` (action)
    - [`listStaticSiteFunctionAppSettings`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/StaticSiteARMResource.tsp#L307) — `POST` (action)
    - [`listStaticSiteFunctions`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/StaticSiteARMResource.tsp#L269) — `GET` (action)
    - [`listStaticSiteSecrets`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/StaticSiteARMResource.tsp#L319) — `POST` (action)
    - [`listStaticSiteUsers`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/StaticSiteARMResource.tsp#L143) — `POST` (action)
    - [`resetStaticSiteApiKey`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/StaticSiteARMResource.tsp#L344) — `POST` (action)
    - [`updateStaticSite`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/StaticSiteARMResource.tsp#L92) — `PATCH` (update)
    - [`updateStaticSiteUser`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/StaticSiteARMResource.tsp#L188) — `PATCH` (action)

### MAR-671294A0530D40C7

**Operation:** [`Microsoft.Web.StaticSiteARMResources.listStaticSiteFunctions`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/StaticSiteARMResource.tsp#L276)  
**Location:** [`specification/web/resource-manager/Microsoft.Web/AppService/StaticSiteARMResource.tsp:276:3`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/StaticSiteARMResource.tsp#L276)  
**HTTP:** `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Web/staticSites/{name}/functions`  
**Diagnostic (warning, model-as-resource):** This GET operation looks like a resource operation. Use @armResourceList or the corresponding standard ARM resource operation template instead of an action or unregistered operation.  
**Correlation:** `matched`  
**Recommendation (correct-resource-operation-decorator):** Review whether this operation is intended to be a resource lifecycle or list operation. If so, use `@armResourceList` with the exact appropriate registered resource model, or use a matching standard ARM resource operation template. If it is genuinely an action, preserve its current route and HTTP verb and review whether the inferred resource shape is intentional; changing the verb is not an automatic fix. The suggested remediation has not been validated.

**Evidence:**

- The semantic operation resolves to `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Web/staticSites/{name}/functions`.
- The rule classified this operation as resource-shaped using decorators and parameter metadata. This is not proof of intended scope; classification requires review.
- The diagnostic reports HTTP verb `GET`.
- The rule recommends `@armResourceList` from the matched route and response shape.
- 1 resolved resource record(s) contain the exact semantic operation.

**Correlated resource records and operations:**

- [`Microsoft.Web/staticSites`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/StaticSiteARMResource.tsp#L13)
  - Scope: resource group scope
  - Resource instance path: `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Web/staticSites/{name}`
  - Operations:
    - [`createOrUpdateStaticSite`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/StaticSiteARMResource.tsp#L75) — `PUT` (createOrUpdate)
    - [`createOrUpdateStaticSiteAppSettings`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/StaticSiteARMResource.tsp#L211) — `PUT` (action)
    - [`createOrUpdateStaticSiteFunctionAppSettings`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/StaticSiteARMResource.tsp#L226) — `PUT` (action)
    - [`createUserRolesInvitationLink`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/StaticSiteARMResource.tsp#L241) — `POST` (action)
    - [`createZipDeploymentForStaticSite`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/StaticSiteARMResource.tsp#L372) — `POST` (action)
    - [`deleteStaticSite`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/StaticSiteARMResource.tsp#L112) — `DELETE` (delete)
    - [`deleteStaticSiteUser`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/StaticSiteARMResource.tsp#L164) — `DELETE` (action)
    - [`detachStaticSite`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/StaticSiteARMResource.tsp#L253) — `POST` (action)
    - [`getDatabaseConnectionsWithDetails`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/StaticSiteARMResource.tsp#L359) — `POST` (action)
    - [`getPrivateLinkResources`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/StaticSiteARMResource.tsp#L331) — `GET` (action)
    - [`getStaticSite`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/StaticSiteARMResource.tsp#L66) — `GET` (read)
    - [`getStaticSitesByResourceGroup`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/StaticSiteARMResource.tsp#L123) — `GET` (list)
    - [`list`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/StaticSiteARMResource.tsp#L133) — `GET` (list)
    - [`listStaticSiteAppSettings`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/StaticSiteARMResource.tsp#L283) — `POST` (action)
    - [`listStaticSiteConfiguredRoles`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/StaticSiteARMResource.tsp#L295) — `POST` (action)
    - [`listStaticSiteFunctionAppSettings`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/StaticSiteARMResource.tsp#L307) — `POST` (action)
    - [`listStaticSiteFunctions`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/StaticSiteARMResource.tsp#L269) — `GET` (action)
    - [`listStaticSiteSecrets`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/StaticSiteARMResource.tsp#L319) — `POST` (action)
    - [`listStaticSiteUsers`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/StaticSiteARMResource.tsp#L143) — `POST` (action)
    - [`resetStaticSiteApiKey`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/StaticSiteARMResource.tsp#L344) — `POST` (action)
    - [`updateStaticSite`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/StaticSiteARMResource.tsp#L92) — `PATCH` (update)
    - [`updateStaticSiteUser`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/StaticSiteARMResource.tsp#L188) — `PATCH` (action)

### MAR-C7A571EB88A3C560

**Operation:** [`Microsoft.Web.StaticSiteARMResources.getPrivateLinkResources`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/StaticSiteARMResource.tsp#L337)  
**Location:** [`specification/web/resource-manager/Microsoft.Web/AppService/StaticSiteARMResource.tsp:337:3`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/StaticSiteARMResource.tsp#L337)  
**HTTP:** `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Web/staticSites/{name}/privateLinkResources`  
**Diagnostic (warning, model-as-resource):** This GET operation looks like a resource operation. Use @armResourceList or the corresponding standard ARM resource operation template instead of an action or unregistered operation.  
**Correlation:** `matched`  
**Recommendation (correct-resource-operation-decorator):** Review whether this operation is intended to be a resource lifecycle or list operation. If so, use `@armResourceList` with the exact appropriate registered resource model, or use a matching standard ARM resource operation template. If it is genuinely an action, preserve its current route and HTTP verb and review whether the inferred resource shape is intentional; changing the verb is not an automatic fix. The suggested remediation has not been validated.

**Evidence:**

- The semantic operation resolves to `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Web/staticSites/{name}/privateLinkResources`.
- The rule classified this operation as resource-shaped using decorators and parameter metadata. This is not proof of intended scope; classification requires review.
- The diagnostic reports HTTP verb `GET`.
- The rule recommends `@armResourceList` from the matched route and response shape.
- 1 resolved resource record(s) contain the exact semantic operation.

**Correlated resource records and operations:**

- [`Microsoft.Web/staticSites`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/StaticSiteARMResource.tsp#L13)
  - Scope: resource group scope
  - Resource instance path: `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Web/staticSites/{name}`
  - Operations:
    - [`createOrUpdateStaticSite`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/StaticSiteARMResource.tsp#L75) — `PUT` (createOrUpdate)
    - [`createOrUpdateStaticSiteAppSettings`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/StaticSiteARMResource.tsp#L211) — `PUT` (action)
    - [`createOrUpdateStaticSiteFunctionAppSettings`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/StaticSiteARMResource.tsp#L226) — `PUT` (action)
    - [`createUserRolesInvitationLink`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/StaticSiteARMResource.tsp#L241) — `POST` (action)
    - [`createZipDeploymentForStaticSite`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/StaticSiteARMResource.tsp#L372) — `POST` (action)
    - [`deleteStaticSite`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/StaticSiteARMResource.tsp#L112) — `DELETE` (delete)
    - [`deleteStaticSiteUser`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/StaticSiteARMResource.tsp#L164) — `DELETE` (action)
    - [`detachStaticSite`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/StaticSiteARMResource.tsp#L253) — `POST` (action)
    - [`getDatabaseConnectionsWithDetails`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/StaticSiteARMResource.tsp#L359) — `POST` (action)
    - [`getPrivateLinkResources`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/StaticSiteARMResource.tsp#L331) — `GET` (action)
    - [`getStaticSite`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/StaticSiteARMResource.tsp#L66) — `GET` (read)
    - [`getStaticSitesByResourceGroup`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/StaticSiteARMResource.tsp#L123) — `GET` (list)
    - [`list`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/StaticSiteARMResource.tsp#L133) — `GET` (list)
    - [`listStaticSiteAppSettings`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/StaticSiteARMResource.tsp#L283) — `POST` (action)
    - [`listStaticSiteConfiguredRoles`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/StaticSiteARMResource.tsp#L295) — `POST` (action)
    - [`listStaticSiteFunctionAppSettings`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/StaticSiteARMResource.tsp#L307) — `POST` (action)
    - [`listStaticSiteFunctions`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/StaticSiteARMResource.tsp#L269) — `GET` (action)
    - [`listStaticSiteSecrets`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/StaticSiteARMResource.tsp#L319) — `POST` (action)
    - [`listStaticSiteUsers`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/StaticSiteARMResource.tsp#L143) — `POST` (action)
    - [`resetStaticSiteApiKey`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/StaticSiteARMResource.tsp#L344) — `POST` (action)
    - [`updateStaticSite`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/StaticSiteARMResource.tsp#L92) — `PATCH` (update)
    - [`updateStaticSiteUser`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/StaticSiteARMResource.tsp#L188) — `PATCH` (action)

### MAR-1BBD5379034A7BD0

**Operation:** [`Microsoft.Web.StaticSiteBuildARMResources.listStaticSiteBuildFunctions`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/StaticSiteBuildARMResource.tsp#L109)  
**Location:** [`specification/web/resource-manager/Microsoft.Web/AppService/StaticSiteBuildARMResource.tsp:109:3`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/StaticSiteBuildARMResource.tsp#L109)  
**HTTP:** `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Web/staticSites/{name}/builds/{environmentName}/functions`  
**Diagnostic (warning, model-as-resource):** This GET operation looks like a resource operation. Use @armResourceList or the corresponding standard ARM resource operation template instead of an action or unregistered operation.  
**Correlation:** `matched`  
**Recommendation (correct-resource-operation-decorator):** Review whether this operation is intended to be a resource lifecycle or list operation. If so, use `@armResourceList` with the exact appropriate registered resource model, or use a matching standard ARM resource operation template. If it is genuinely an action, preserve its current route and HTTP verb and review whether the inferred resource shape is intentional; changing the verb is not an automatic fix. The suggested remediation has not been validated.

**Evidence:**

- The semantic operation resolves to `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Web/staticSites/{name}/builds/{environmentName}/functions`.
- The rule classified this operation as resource-shaped using decorators and parameter metadata. This is not proof of intended scope; classification requires review.
- The diagnostic reports HTTP verb `GET`.
- The rule recommends `@armResourceList` from the matched route and response shape.
- 1 resolved resource record(s) contain the exact semantic operation.

**Correlated resource records and operations:**

- [`Microsoft.Web/staticSites/builds`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/StaticSiteBuildARMResource.tsp#L14)
  - Scope: resource group scope
  - Resource instance path: `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Web/staticSites/{name}/builds/{environmentName}`
  - Operations:
    - [`createOrUpdateStaticSiteBuildAppSettings`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/StaticSiteBuildARMResource.tsp#L72) — `PUT` (action)
    - [`createOrUpdateStaticSiteBuildFunctionAppSettings`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/StaticSiteBuildARMResource.tsp#L87) — `PUT` (action)
    - [`createZipDeploymentForStaticSiteBuild`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/StaticSiteBuildARMResource.tsp#L153) — `POST` (action)
    - [`deleteStaticSiteBuild`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/StaticSiteBuildARMResource.tsp#L48) — `DELETE` (delete)
    - [`getBuildDatabaseConnectionsWithDetails`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/StaticSiteBuildARMResource.tsp#L140) — `POST` (action)
    - [`getStaticSiteBuild`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/StaticSiteBuildARMResource.tsp#L39) — `GET` (read)
    - [`getStaticSiteBuilds`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/StaticSiteBuildARMResource.tsp#L62) — `GET` (list)
    - [`listStaticSiteBuildAppSettings`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/StaticSiteBuildARMResource.tsp#L116) — `POST` (action)
    - [`listStaticSiteBuildFunctionAppSettings`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/StaticSiteBuildARMResource.tsp#L128) — `POST` (action)
    - [`listStaticSiteBuildFunctions`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/StaticSiteBuildARMResource.tsp#L102) — `GET` (action)

### MAR-DEE8081ED50B0227

**Operation:** [`Microsoft.Web.StaticSitesAsyncOperations.getOperationStatus`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/StaticSitesAsyncOperations.tsp#L26)  
**Location:** [`specification/web/resource-manager/Microsoft.Web/AppService/StaticSitesAsyncOperations.tsp:26:3`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/StaticSitesAsyncOperations.tsp#L26)  
**HTTP:** `GET /subscriptions/{subscriptionId}/providers/Microsoft.Web/locations/{location}/staticSitesOperationStatuses/{operationId}`  
**Diagnostic (warning, model-as-resource):** This GET operation looks like a resource operation. Use @armResourceRead or the corresponding standard ARM resource operation template instead of an action or unregistered operation.  
**Correlation:** `unmatched` - No resolved resource operation has the same semantic Operation target; route or name similarity was not used.  
**Recommendation (correct-resource-operation-decorator):** Review whether this operation is intended to be a resource lifecycle or list operation. If so, use `@armResourceRead` with the exact appropriate registered resource model, or use a matching standard ARM resource operation template. If it is genuinely an action, preserve its current route and HTTP verb and review whether the inferred resource shape is intentional; changing the verb is not an automatic fix. The suggested remediation has not been validated.

**Evidence:**

- The semantic operation resolves to `GET /subscriptions/{subscriptionId}/providers/Microsoft.Web/locations/{location}/staticSitesOperationStatuses/{operationId}`.
- The rule classified this operation as resource-shaped using decorators and parameter metadata. This is not proof of intended scope; classification requires review.
- The diagnostic reports HTTP verb `GET`.
- The rule recommends `@armResourceRead` from the matched route and response shape.
- No resource association was established from the same semantic operation; absence from the resolved inventory is not proof of provider scope.

**Correlated resource records and operations:**

- No resolved resource records matched.

### MAR-95B2F574F1114D89

**Operation:** [`Microsoft.Web.StaticSitesAsyncOperations.getOperationResult`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/StaticSitesAsyncOperations.tsp#L46)  
**Location:** [`specification/web/resource-manager/Microsoft.Web/AppService/StaticSitesAsyncOperations.tsp:46:3`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/StaticSitesAsyncOperations.tsp#L46)  
**HTTP:** `GET /subscriptions/{subscriptionId}/providers/Microsoft.Web/locations/{location}/staticSitesOperationResults/{operationId}`  
**Diagnostic (warning, model-as-resource):** This GET operation looks like a resource operation. Use @armResourceRead or the corresponding standard ARM resource operation template instead of an action or unregistered operation.  
**Correlation:** `unmatched` - No resolved resource operation has the same semantic Operation target; route or name similarity was not used.  
**Recommendation (correct-resource-operation-decorator):** Review whether this operation is intended to be a resource lifecycle or list operation. If so, use `@armResourceRead` with the exact appropriate registered resource model, or use a matching standard ARM resource operation template. If it is genuinely an action, preserve its current route and HTTP verb and review whether the inferred resource shape is intentional; changing the verb is not an automatic fix. The suggested remediation has not been validated.

**Evidence:**

- The semantic operation resolves to `GET /subscriptions/{subscriptionId}/providers/Microsoft.Web/locations/{location}/staticSitesOperationResults/{operationId}`.
- The rule classified this operation as resource-shaped using decorators and parameter metadata. This is not proof of intended scope; classification requires review.
- The diagnostic reports HTTP verb `GET`.
- The rule recommends `@armResourceRead` from the matched route and response shape.
- No resource association was established from the same semantic operation; absence from the resolved inventory is not proof of provider scope.

**Correlated resource records and operations:**

- No resolved resource records matched.

### MAR-10AD565D980F923B

**Operation:** [`Microsoft.Web.AppServiceEnvironments.listWorkerPoolInstanceMetricDefinitions`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/WorkerPoolResource.tsp#L321)  
**Location:** [`specification/web/resource-manager/Microsoft.Web/AppService/WorkerPoolResource.tsp:321:3`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/WorkerPoolResource.tsp#L321)  
**HTTP:** `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Web/hostingEnvironments/{name}/workerPools/{workerPoolName}/instances/{instance}/metricdefinitions`  
**Diagnostic (warning, model-as-resource):** This GET operation looks like a resource operation. Use @armResourceList or the corresponding standard ARM resource operation template instead of an action or unregistered operation.  
**Correlation:** `matched`  
**Recommendation (correct-resource-operation-decorator):** Review whether this operation is intended to be a resource lifecycle or list operation. If so, use `@armResourceList` with the exact appropriate registered resource model, or use a matching standard ARM resource operation template. If it is genuinely an action, preserve its current route and HTTP verb and review whether the inferred resource shape is intentional; changing the verb is not an automatic fix. The suggested remediation has not been validated.

**Evidence:**

- The semantic operation resolves to `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Web/hostingEnvironments/{name}/workerPools/{workerPoolName}/instances/{instance}/metricdefinitions`.
- The rule classified this operation as resource-shaped using decorators and parameter metadata. This is not proof of intended scope; classification requires review.
- The diagnostic reports HTTP verb `GET`.
- The rule recommends `@armResourceList` from the matched route and response shape.
- 1 resolved resource record(s) contain the exact semantic operation.

**Correlated resource records and operations:**

- [`Microsoft.Web/hostingEnvironments/workerPools`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/WorkerPoolResource.tsp#L14)
  - Scope: resource group scope
  - Resource instance path: `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Web/hostingEnvironments/{name}/workerPools/{workerPoolName}`
  - Operations:
    - [`createOrUpdateWorkerPool`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/WorkerPoolResource.tsp#L265) — `PUT` (createOrUpdate)
    - [`getWorkerPool`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/WorkerPoolResource.tsp#L256) — `GET` (read)
    - [`listWebWorkerMetricDefinitions`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/WorkerPoolResource.tsp#L335) — `GET` (action)
    - [`listWebWorkerUsages`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/WorkerPoolResource.tsp#L363) — `GET` (action)
    - [`listWorkerPoolInstanceMetricDefinitions`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/WorkerPoolResource.tsp#L313) — `GET` (action)
    - [`listWorkerPools`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/WorkerPoolResource.tsp#L302) — `GET` (list)
    - [`listWorkerPoolSkus`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/WorkerPoolResource.tsp#L349) — `GET` (action)
    - [`updateWorkerPool`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/WorkerPoolResource.tsp#L282) — `PATCH` (update)

### MAR-6CB8A06088EB9A79

**Operation:** [`Microsoft.Web.AppServiceEnvironments.listWebWorkerMetricDefinitions`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/WorkerPoolResource.tsp#L342)  
**Location:** [`specification/web/resource-manager/Microsoft.Web/AppService/WorkerPoolResource.tsp:342:3`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/WorkerPoolResource.tsp#L342)  
**HTTP:** `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Web/hostingEnvironments/{name}/workerPools/{workerPoolName}/metricdefinitions`  
**Diagnostic (warning, model-as-resource):** This GET operation looks like a resource operation. Use @armResourceList or the corresponding standard ARM resource operation template instead of an action or unregistered operation.  
**Correlation:** `matched`  
**Recommendation (correct-resource-operation-decorator):** Review whether this operation is intended to be a resource lifecycle or list operation. If so, use `@armResourceList` with the exact appropriate registered resource model, or use a matching standard ARM resource operation template. If it is genuinely an action, preserve its current route and HTTP verb and review whether the inferred resource shape is intentional; changing the verb is not an automatic fix. The suggested remediation has not been validated.

**Evidence:**

- The semantic operation resolves to `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Web/hostingEnvironments/{name}/workerPools/{workerPoolName}/metricdefinitions`.
- The rule classified this operation as resource-shaped using decorators and parameter metadata. This is not proof of intended scope; classification requires review.
- The diagnostic reports HTTP verb `GET`.
- The rule recommends `@armResourceList` from the matched route and response shape.
- 1 resolved resource record(s) contain the exact semantic operation.

**Correlated resource records and operations:**

- [`Microsoft.Web/hostingEnvironments/workerPools`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/WorkerPoolResource.tsp#L14)
  - Scope: resource group scope
  - Resource instance path: `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Web/hostingEnvironments/{name}/workerPools/{workerPoolName}`
  - Operations:
    - [`createOrUpdateWorkerPool`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/WorkerPoolResource.tsp#L265) — `PUT` (createOrUpdate)
    - [`getWorkerPool`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/WorkerPoolResource.tsp#L256) — `GET` (read)
    - [`listWebWorkerMetricDefinitions`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/WorkerPoolResource.tsp#L335) — `GET` (action)
    - [`listWebWorkerUsages`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/WorkerPoolResource.tsp#L363) — `GET` (action)
    - [`listWorkerPoolInstanceMetricDefinitions`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/WorkerPoolResource.tsp#L313) — `GET` (action)
    - [`listWorkerPools`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/WorkerPoolResource.tsp#L302) — `GET` (list)
    - [`listWorkerPoolSkus`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/WorkerPoolResource.tsp#L349) — `GET` (action)
    - [`updateWorkerPool`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/WorkerPoolResource.tsp#L282) — `PATCH` (update)

### MAR-E0CA1B3332405674

**Operation:** [`Microsoft.Web.AppServiceEnvironments.listWebWorkerUsages`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/WorkerPoolResource.tsp#L370)  
**Location:** [`specification/web/resource-manager/Microsoft.Web/AppService/WorkerPoolResource.tsp:370:3`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/WorkerPoolResource.tsp#L370)  
**HTTP:** `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Web/hostingEnvironments/{name}/workerPools/{workerPoolName}/usages`  
**Diagnostic (warning, model-as-resource):** This GET operation looks like a resource operation. Use @armResourceList or the corresponding standard ARM resource operation template instead of an action or unregistered operation.  
**Correlation:** `matched`  
**Recommendation (correct-resource-operation-decorator):** Review whether this operation is intended to be a resource lifecycle or list operation. If so, use `@armResourceList` with the exact appropriate registered resource model, or use a matching standard ARM resource operation template. If it is genuinely an action, preserve its current route and HTTP verb and review whether the inferred resource shape is intentional; changing the verb is not an automatic fix. The suggested remediation has not been validated.

**Evidence:**

- The semantic operation resolves to `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Web/hostingEnvironments/{name}/workerPools/{workerPoolName}/usages`.
- The rule classified this operation as resource-shaped using decorators and parameter metadata. This is not proof of intended scope; classification requires review.
- The diagnostic reports HTTP verb `GET`.
- The rule recommends `@armResourceList` from the matched route and response shape.
- 1 resolved resource record(s) contain the exact semantic operation.

**Correlated resource records and operations:**

- [`Microsoft.Web/hostingEnvironments/workerPools`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/WorkerPoolResource.tsp#L14)
  - Scope: resource group scope
  - Resource instance path: `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Web/hostingEnvironments/{name}/workerPools/{workerPoolName}`
  - Operations:
    - [`createOrUpdateWorkerPool`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/WorkerPoolResource.tsp#L265) — `PUT` (createOrUpdate)
    - [`getWorkerPool`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/WorkerPoolResource.tsp#L256) — `GET` (read)
    - [`listWebWorkerMetricDefinitions`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/WorkerPoolResource.tsp#L335) — `GET` (action)
    - [`listWebWorkerUsages`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/WorkerPoolResource.tsp#L363) — `GET` (action)
    - [`listWorkerPoolInstanceMetricDefinitions`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/WorkerPoolResource.tsp#L313) — `GET` (action)
    - [`listWorkerPools`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/WorkerPoolResource.tsp#L302) — `GET` (list)
    - [`listWorkerPoolSkus`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/WorkerPoolResource.tsp#L349) — `GET` (action)
    - [`updateWorkerPool`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/web/resource-manager/Microsoft.Web/AppService/WorkerPoolResource.tsp#L282) — `PATCH` (update)
