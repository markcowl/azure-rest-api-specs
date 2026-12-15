# model-as-resource details

- Spec: `specification/web/resource-manager/Microsoft.Web/AppService`
- Source commit: `27731940fbefb9f976cc56b92e67d51983c471d6`
- Status: `succeeded-findings`
- Rule: `@azure-tools/typespec-azure-resource-manager/model-as-resource`
- Operation correlation: `semantic-operation-identity`
- [Aggregate report](../../../../../../documentation/typespec-arm-resource-data/Report_20261214_model-as-resource/README.md)
- [Machine-readable diagnostics](diagnostics.json)

## Findings

### MAR-7D8E7F434849A186

**Operation:** [`Microsoft.Web.AppServiceEnvironmentResources.getPrivateLinkResources`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/AppServiceEnvironmentResource.tsp#L295)  
**Location:** [`specification/web/resource-manager/Microsoft.Web/AppService/AppServiceEnvironmentResource.tsp:295:3`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/AppServiceEnvironmentResource.tsp#L295)  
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

- [`Microsoft.Web/hostingEnvironments`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/AppServiceEnvironmentResource.tsp#L13)
  - Scope: resource group scope
  - Resource instance path: `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Web/hostingEnvironments/{name}`
  - Operations:
    - [`changeVnet`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/AppServiceEnvironmentResource.tsp#L162) — `POST` (action)
    - [`createOrUpdate`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/AppServiceEnvironmentResource.tsp#L61) — `PUT` (createOrUpdate)
    - [`delete`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/AppServiceEnvironmentResource.tsp#L107) — `DELETE` (delete)
    - [`disableAllForHostingEnvironment`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/AppServiceEnvironmentResource.tsp#L482) — `POST` (action)
    - [`get`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/AppServiceEnvironmentResource.tsp#L51) — `GET` (read)
    - [`getDiagnosticsItem`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/AppServiceEnvironmentResource.tsp#L196) — `GET` (action)
    - [`getInboundNetworkDependenciesEndpoints`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/AppServiceEnvironmentResource.tsp#L216) — `GET` (action)
    - [`getOutboundNetworkDependenciesEndpoints`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/AppServiceEnvironmentResource.tsp#L273) — `GET` (action)
    - [`getPrivateLinkResources`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/AppServiceEnvironmentResource.tsp#L288) — `GET` (action)
    - [`list`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/AppServiceEnvironmentResource.tsp#L136) — `GET` (list)
    - [`listAppServicePlans`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/AppServiceEnvironmentResource.tsp#L335) — `GET` (action)
    - [`listByResourceGroup`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/AppServiceEnvironmentResource.tsp#L125) — `GET` (list)
    - [`listCapacities`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/AppServiceEnvironmentResource.tsp#L147) — `GET` (action)
    - [`listDiagnostics`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/AppServiceEnvironmentResource.tsp#L182) — `GET` (action)
    - [`listHistoryForHostingEnvironment`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/AppServiceEnvironmentResource.tsp#L417) — `GET` (action)
    - [`listOperations`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/AppServiceEnvironmentResource.tsp#L259) — `GET` (action)
    - [`listRecommendedRulesForHostingEnvironment`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/AppServiceEnvironmentResource.tsp#L450) — `GET` (action)
    - [`listUsages`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/AppServiceEnvironmentResource.tsp#L391) — `GET` (action)
    - [`listWebApps`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/AppServiceEnvironmentResource.tsp#L350) — `GET` (action)
    - [`reboot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/AppServiceEnvironmentResource.tsp#L302) — `POST` (action)
    - [`resetAllFiltersForHostingEnvironment`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/AppServiceEnvironmentResource.tsp#L508) — `POST` (action)
    - [`resume`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/AppServiceEnvironmentResource.tsp#L316) — `POST` (action)
    - [`suspend`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/AppServiceEnvironmentResource.tsp#L372) — `POST` (action)
    - [`testUpgradeAvailableNotification`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/AppServiceEnvironmentResource.tsp#L231) — `POST` (action)
    - [`update`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/AppServiceEnvironmentResource.tsp#L85) — `PATCH` (update)
    - [`upgrade`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/AppServiceEnvironmentResource.tsp#L246) — `POST` (action)

### MAR-AF5A7030866AFAD0

**Operation:** [`Microsoft.Web.AppServiceEnvironmentResources.listAppServicePlans`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/AppServiceEnvironmentResource.tsp#L343)  
**Location:** [`specification/web/resource-manager/Microsoft.Web/AppService/AppServiceEnvironmentResource.tsp:343:3`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/AppServiceEnvironmentResource.tsp#L343)  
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

- [`Microsoft.Web/hostingEnvironments`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/AppServiceEnvironmentResource.tsp#L13)
  - Scope: resource group scope
  - Resource instance path: `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Web/hostingEnvironments/{name}`
  - Operations:
    - [`changeVnet`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/AppServiceEnvironmentResource.tsp#L162) — `POST` (action)
    - [`createOrUpdate`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/AppServiceEnvironmentResource.tsp#L61) — `PUT` (createOrUpdate)
    - [`delete`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/AppServiceEnvironmentResource.tsp#L107) — `DELETE` (delete)
    - [`disableAllForHostingEnvironment`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/AppServiceEnvironmentResource.tsp#L482) — `POST` (action)
    - [`get`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/AppServiceEnvironmentResource.tsp#L51) — `GET` (read)
    - [`getDiagnosticsItem`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/AppServiceEnvironmentResource.tsp#L196) — `GET` (action)
    - [`getInboundNetworkDependenciesEndpoints`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/AppServiceEnvironmentResource.tsp#L216) — `GET` (action)
    - [`getOutboundNetworkDependenciesEndpoints`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/AppServiceEnvironmentResource.tsp#L273) — `GET` (action)
    - [`getPrivateLinkResources`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/AppServiceEnvironmentResource.tsp#L288) — `GET` (action)
    - [`list`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/AppServiceEnvironmentResource.tsp#L136) — `GET` (list)
    - [`listAppServicePlans`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/AppServiceEnvironmentResource.tsp#L335) — `GET` (action)
    - [`listByResourceGroup`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/AppServiceEnvironmentResource.tsp#L125) — `GET` (list)
    - [`listCapacities`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/AppServiceEnvironmentResource.tsp#L147) — `GET` (action)
    - [`listDiagnostics`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/AppServiceEnvironmentResource.tsp#L182) — `GET` (action)
    - [`listHistoryForHostingEnvironment`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/AppServiceEnvironmentResource.tsp#L417) — `GET` (action)
    - [`listOperations`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/AppServiceEnvironmentResource.tsp#L259) — `GET` (action)
    - [`listRecommendedRulesForHostingEnvironment`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/AppServiceEnvironmentResource.tsp#L450) — `GET` (action)
    - [`listUsages`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/AppServiceEnvironmentResource.tsp#L391) — `GET` (action)
    - [`listWebApps`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/AppServiceEnvironmentResource.tsp#L350) — `GET` (action)
    - [`reboot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/AppServiceEnvironmentResource.tsp#L302) — `POST` (action)
    - [`resetAllFiltersForHostingEnvironment`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/AppServiceEnvironmentResource.tsp#L508) — `POST` (action)
    - [`resume`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/AppServiceEnvironmentResource.tsp#L316) — `POST` (action)
    - [`suspend`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/AppServiceEnvironmentResource.tsp#L372) — `POST` (action)
    - [`testUpgradeAvailableNotification`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/AppServiceEnvironmentResource.tsp#L231) — `POST` (action)
    - [`update`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/AppServiceEnvironmentResource.tsp#L85) — `PATCH` (update)
    - [`upgrade`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/AppServiceEnvironmentResource.tsp#L246) — `POST` (action)

### MAR-7A3F069A9395F3E9

**Operation:** [`Microsoft.Web.AppServiceEnvironmentResources.listWebApps`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/AppServiceEnvironmentResource.tsp#L358)  
**Location:** [`specification/web/resource-manager/Microsoft.Web/AppService/AppServiceEnvironmentResource.tsp:358:3`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/AppServiceEnvironmentResource.tsp#L358)  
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

- [`Microsoft.Web/hostingEnvironments`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/AppServiceEnvironmentResource.tsp#L13)
  - Scope: resource group scope
  - Resource instance path: `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Web/hostingEnvironments/{name}`
  - Operations:
    - [`changeVnet`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/AppServiceEnvironmentResource.tsp#L162) — `POST` (action)
    - [`createOrUpdate`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/AppServiceEnvironmentResource.tsp#L61) — `PUT` (createOrUpdate)
    - [`delete`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/AppServiceEnvironmentResource.tsp#L107) — `DELETE` (delete)
    - [`disableAllForHostingEnvironment`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/AppServiceEnvironmentResource.tsp#L482) — `POST` (action)
    - [`get`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/AppServiceEnvironmentResource.tsp#L51) — `GET` (read)
    - [`getDiagnosticsItem`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/AppServiceEnvironmentResource.tsp#L196) — `GET` (action)
    - [`getInboundNetworkDependenciesEndpoints`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/AppServiceEnvironmentResource.tsp#L216) — `GET` (action)
    - [`getOutboundNetworkDependenciesEndpoints`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/AppServiceEnvironmentResource.tsp#L273) — `GET` (action)
    - [`getPrivateLinkResources`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/AppServiceEnvironmentResource.tsp#L288) — `GET` (action)
    - [`list`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/AppServiceEnvironmentResource.tsp#L136) — `GET` (list)
    - [`listAppServicePlans`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/AppServiceEnvironmentResource.tsp#L335) — `GET` (action)
    - [`listByResourceGroup`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/AppServiceEnvironmentResource.tsp#L125) — `GET` (list)
    - [`listCapacities`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/AppServiceEnvironmentResource.tsp#L147) — `GET` (action)
    - [`listDiagnostics`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/AppServiceEnvironmentResource.tsp#L182) — `GET` (action)
    - [`listHistoryForHostingEnvironment`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/AppServiceEnvironmentResource.tsp#L417) — `GET` (action)
    - [`listOperations`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/AppServiceEnvironmentResource.tsp#L259) — `GET` (action)
    - [`listRecommendedRulesForHostingEnvironment`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/AppServiceEnvironmentResource.tsp#L450) — `GET` (action)
    - [`listUsages`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/AppServiceEnvironmentResource.tsp#L391) — `GET` (action)
    - [`listWebApps`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/AppServiceEnvironmentResource.tsp#L350) — `GET` (action)
    - [`reboot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/AppServiceEnvironmentResource.tsp#L302) — `POST` (action)
    - [`resetAllFiltersForHostingEnvironment`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/AppServiceEnvironmentResource.tsp#L508) — `POST` (action)
    - [`resume`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/AppServiceEnvironmentResource.tsp#L316) — `POST` (action)
    - [`suspend`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/AppServiceEnvironmentResource.tsp#L372) — `POST` (action)
    - [`testUpgradeAvailableNotification`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/AppServiceEnvironmentResource.tsp#L231) — `POST` (action)
    - [`update`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/AppServiceEnvironmentResource.tsp#L85) — `PATCH` (update)
    - [`upgrade`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/AppServiceEnvironmentResource.tsp#L246) — `POST` (action)

### MAR-4CCCD4424C297E51

**Operation:** [`Microsoft.Web.AppServiceEnvironmentRecommendations.listHistoryForHostingEnvironment`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/AppServiceEnvironmentResource.tsp#L430)  
**Location:** [`specification/web/resource-manager/Microsoft.Web/AppService/AppServiceEnvironmentResource.tsp:430:3`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/AppServiceEnvironmentResource.tsp#L430)  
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

- [`Microsoft.Web/hostingEnvironments`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/AppServiceEnvironmentResource.tsp#L13)
  - Scope: resource group scope
  - Resource instance path: `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Web/hostingEnvironments/{name}`
  - Operations:
    - [`changeVnet`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/AppServiceEnvironmentResource.tsp#L162) — `POST` (action)
    - [`createOrUpdate`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/AppServiceEnvironmentResource.tsp#L61) — `PUT` (createOrUpdate)
    - [`delete`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/AppServiceEnvironmentResource.tsp#L107) — `DELETE` (delete)
    - [`disableAllForHostingEnvironment`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/AppServiceEnvironmentResource.tsp#L482) — `POST` (action)
    - [`get`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/AppServiceEnvironmentResource.tsp#L51) — `GET` (read)
    - [`getDiagnosticsItem`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/AppServiceEnvironmentResource.tsp#L196) — `GET` (action)
    - [`getInboundNetworkDependenciesEndpoints`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/AppServiceEnvironmentResource.tsp#L216) — `GET` (action)
    - [`getOutboundNetworkDependenciesEndpoints`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/AppServiceEnvironmentResource.tsp#L273) — `GET` (action)
    - [`getPrivateLinkResources`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/AppServiceEnvironmentResource.tsp#L288) — `GET` (action)
    - [`list`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/AppServiceEnvironmentResource.tsp#L136) — `GET` (list)
    - [`listAppServicePlans`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/AppServiceEnvironmentResource.tsp#L335) — `GET` (action)
    - [`listByResourceGroup`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/AppServiceEnvironmentResource.tsp#L125) — `GET` (list)
    - [`listCapacities`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/AppServiceEnvironmentResource.tsp#L147) — `GET` (action)
    - [`listDiagnostics`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/AppServiceEnvironmentResource.tsp#L182) — `GET` (action)
    - [`listHistoryForHostingEnvironment`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/AppServiceEnvironmentResource.tsp#L417) — `GET` (action)
    - [`listOperations`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/AppServiceEnvironmentResource.tsp#L259) — `GET` (action)
    - [`listRecommendedRulesForHostingEnvironment`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/AppServiceEnvironmentResource.tsp#L450) — `GET` (action)
    - [`listUsages`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/AppServiceEnvironmentResource.tsp#L391) — `GET` (action)
    - [`listWebApps`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/AppServiceEnvironmentResource.tsp#L350) — `GET` (action)
    - [`reboot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/AppServiceEnvironmentResource.tsp#L302) — `POST` (action)
    - [`resetAllFiltersForHostingEnvironment`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/AppServiceEnvironmentResource.tsp#L508) — `POST` (action)
    - [`resume`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/AppServiceEnvironmentResource.tsp#L316) — `POST` (action)
    - [`suspend`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/AppServiceEnvironmentResource.tsp#L372) — `POST` (action)
    - [`testUpgradeAvailableNotification`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/AppServiceEnvironmentResource.tsp#L231) — `POST` (action)
    - [`update`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/AppServiceEnvironmentResource.tsp#L85) — `PATCH` (update)
    - [`upgrade`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/AppServiceEnvironmentResource.tsp#L246) — `POST` (action)

### MAR-D039F7AB40D325AA

**Operation:** [`Microsoft.Web.AppServiceEnvironmentRecommendations.listRecommendedRulesForHostingEnvironment`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/AppServiceEnvironmentResource.tsp#L463)  
**Location:** [`specification/web/resource-manager/Microsoft.Web/AppService/AppServiceEnvironmentResource.tsp:463:3`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/AppServiceEnvironmentResource.tsp#L463)  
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

- [`Microsoft.Web/hostingEnvironments`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/AppServiceEnvironmentResource.tsp#L13)
  - Scope: resource group scope
  - Resource instance path: `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Web/hostingEnvironments/{name}`
  - Operations:
    - [`changeVnet`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/AppServiceEnvironmentResource.tsp#L162) — `POST` (action)
    - [`createOrUpdate`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/AppServiceEnvironmentResource.tsp#L61) — `PUT` (createOrUpdate)
    - [`delete`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/AppServiceEnvironmentResource.tsp#L107) — `DELETE` (delete)
    - [`disableAllForHostingEnvironment`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/AppServiceEnvironmentResource.tsp#L482) — `POST` (action)
    - [`get`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/AppServiceEnvironmentResource.tsp#L51) — `GET` (read)
    - [`getDiagnosticsItem`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/AppServiceEnvironmentResource.tsp#L196) — `GET` (action)
    - [`getInboundNetworkDependenciesEndpoints`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/AppServiceEnvironmentResource.tsp#L216) — `GET` (action)
    - [`getOutboundNetworkDependenciesEndpoints`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/AppServiceEnvironmentResource.tsp#L273) — `GET` (action)
    - [`getPrivateLinkResources`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/AppServiceEnvironmentResource.tsp#L288) — `GET` (action)
    - [`list`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/AppServiceEnvironmentResource.tsp#L136) — `GET` (list)
    - [`listAppServicePlans`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/AppServiceEnvironmentResource.tsp#L335) — `GET` (action)
    - [`listByResourceGroup`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/AppServiceEnvironmentResource.tsp#L125) — `GET` (list)
    - [`listCapacities`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/AppServiceEnvironmentResource.tsp#L147) — `GET` (action)
    - [`listDiagnostics`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/AppServiceEnvironmentResource.tsp#L182) — `GET` (action)
    - [`listHistoryForHostingEnvironment`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/AppServiceEnvironmentResource.tsp#L417) — `GET` (action)
    - [`listOperations`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/AppServiceEnvironmentResource.tsp#L259) — `GET` (action)
    - [`listRecommendedRulesForHostingEnvironment`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/AppServiceEnvironmentResource.tsp#L450) — `GET` (action)
    - [`listUsages`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/AppServiceEnvironmentResource.tsp#L391) — `GET` (action)
    - [`listWebApps`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/AppServiceEnvironmentResource.tsp#L350) — `GET` (action)
    - [`reboot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/AppServiceEnvironmentResource.tsp#L302) — `POST` (action)
    - [`resetAllFiltersForHostingEnvironment`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/AppServiceEnvironmentResource.tsp#L508) — `POST` (action)
    - [`resume`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/AppServiceEnvironmentResource.tsp#L316) — `POST` (action)
    - [`suspend`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/AppServiceEnvironmentResource.tsp#L372) — `POST` (action)
    - [`testUpgradeAvailableNotification`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/AppServiceEnvironmentResource.tsp#L231) — `POST` (action)
    - [`update`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/AppServiceEnvironmentResource.tsp#L85) — `PATCH` (update)
    - [`upgrade`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/AppServiceEnvironmentResource.tsp#L246) — `POST` (action)

### MAR-D058596B63A7640B

**Operation:** [`Microsoft.Web.AppServicePlans.listHybridConnections`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/AppServicePlan.tsp#L225)  
**Location:** [`specification/web/resource-manager/Microsoft.Web/AppService/AppServicePlan.tsp:225:3`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/AppServicePlan.tsp#L225)  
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

- [`Microsoft.Web/serverfarms`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/AppServicePlan.tsp#L15)
  - Scope: resource group scope
  - Resource instance path: `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Web/serverfarms/{name}`
  - Operations:
    - [`createOrUpdate`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/AppServicePlan.tsp#L127) — `PUT` (createOrUpdate)
    - [`delete`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/AppServicePlan.tsp#L166) — `DELETE` (delete)
    - [`get`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/AppServicePlan.tsp#L116) — `GET` (read)
    - [`getServerFarmInstanceDetails`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/AppServicePlan.tsp#L103) — `POST` (action)
    - [`getServerFarmRdpPassword`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/AppServicePlan.tsp#L70) — `POST` (action)
    - [`getServerFarmSkus`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/AppServicePlan.tsp#L315) — `GET` (action)
    - [`list`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/AppServicePlan.tsp#L184) — `GET` (list)
    - [`listByResourceGroup`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/AppServicePlan.tsp#L173) — `GET` (list)
    - [`listCapabilities`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/AppServicePlan.tsp#L203) — `GET` (action)
    - [`listHybridConnections`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/AppServicePlan.tsp#L217) — `GET` (action)
    - [`listUsages`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/AppServicePlan.tsp#L329) — `GET` (action)
    - [`listWebApps`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/AppServicePlan.tsp#L281) — `GET` (action)
    - [`rebootWorker`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/AppServicePlan.tsp#L351) — `POST` (action)
    - [`recycleManagedInstanceWorker`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/AppServicePlan.tsp#L83) — `POST` (action)
    - [`restartWebApps`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/AppServicePlan.tsp#L232) — `POST` (action)
    - [`startWebApps`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/AppServicePlan.tsp#L253) — `POST` (action)
    - [`stopWebApps`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/AppServicePlan.tsp#L267) — `POST` (action)
    - [`update`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/AppServicePlan.tsp#L145) — `PATCH` (update)

### MAR-FCAB0D64D8D89AEB

**Operation:** [`Microsoft.Web.AppServicePlans.listWebApps`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/AppServicePlan.tsp#L289)  
**Location:** [`specification/web/resource-manager/Microsoft.Web/AppService/AppServicePlan.tsp:289:3`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/AppServicePlan.tsp#L289)  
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

- [`Microsoft.Web/serverfarms`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/AppServicePlan.tsp#L15)
  - Scope: resource group scope
  - Resource instance path: `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Web/serverfarms/{name}`
  - Operations:
    - [`createOrUpdate`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/AppServicePlan.tsp#L127) — `PUT` (createOrUpdate)
    - [`delete`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/AppServicePlan.tsp#L166) — `DELETE` (delete)
    - [`get`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/AppServicePlan.tsp#L116) — `GET` (read)
    - [`getServerFarmInstanceDetails`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/AppServicePlan.tsp#L103) — `POST` (action)
    - [`getServerFarmRdpPassword`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/AppServicePlan.tsp#L70) — `POST` (action)
    - [`getServerFarmSkus`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/AppServicePlan.tsp#L315) — `GET` (action)
    - [`list`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/AppServicePlan.tsp#L184) — `GET` (list)
    - [`listByResourceGroup`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/AppServicePlan.tsp#L173) — `GET` (list)
    - [`listCapabilities`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/AppServicePlan.tsp#L203) — `GET` (action)
    - [`listHybridConnections`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/AppServicePlan.tsp#L217) — `GET` (action)
    - [`listUsages`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/AppServicePlan.tsp#L329) — `GET` (action)
    - [`listWebApps`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/AppServicePlan.tsp#L281) — `GET` (action)
    - [`rebootWorker`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/AppServicePlan.tsp#L351) — `POST` (action)
    - [`recycleManagedInstanceWorker`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/AppServicePlan.tsp#L83) — `POST` (action)
    - [`restartWebApps`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/AppServicePlan.tsp#L232) — `POST` (action)
    - [`startWebApps`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/AppServicePlan.tsp#L253) — `POST` (action)
    - [`stopWebApps`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/AppServicePlan.tsp#L267) — `POST` (action)
    - [`update`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/AppServicePlan.tsp#L145) — `PATCH` (update)

### MAR-091D17BAF858DACF

**Operation:** [`Microsoft.Web.FunctionEnvelopes.createOrUpdateFunctionSecret`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/FunctionEnvelope.tsp#L212)  
**Location:** [`specification/web/resource-manager/Microsoft.Web/AppService/FunctionEnvelope.tsp:212:3`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/FunctionEnvelope.tsp#L212)  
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

- [`Microsoft.Web/sites/functions`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/FunctionEnvelope.tsp#L14)
  - Scope: resource group scope
  - Resource instance path: `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Web/sites/{name}/functions/{functionName}`
  - Operations:
    - [`createFunction`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/FunctionEnvelope.tsp#L165) — `PUT` (createOrUpdate)
    - [`createOrUpdateFunctionSecret`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/FunctionEnvelope.tsp#L205) — `PUT` (action)
    - [`deleteFunction`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/FunctionEnvelope.tsp#L181) — `DELETE` (delete)
    - [`deleteFunctionSecret`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/FunctionEnvelope.tsp#L223) — `DELETE` (action)
    - [`getFunction`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/FunctionEnvelope.tsp#L154) — `GET` (read)
    - [`listFunctionKeys`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/FunctionEnvelope.tsp#L243) — `POST` (action)
    - [`listFunctions`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/FunctionEnvelope.tsp#L194) — `GET` (list)
    - [`listFunctionSecrets`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/FunctionEnvelope.tsp#L256) — `POST` (action)

### MAR-FCFCA826D18B7474

**Operation:** [`Microsoft.Web.FunctionEnvelopes.deleteFunctionSecret`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/FunctionEnvelope.tsp#L231)  
**Location:** [`specification/web/resource-manager/Microsoft.Web/AppService/FunctionEnvelope.tsp:231:3`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/FunctionEnvelope.tsp#L231)  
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

- [`Microsoft.Web/sites/functions`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/FunctionEnvelope.tsp#L14)
  - Scope: resource group scope
  - Resource instance path: `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Web/sites/{name}/functions/{functionName}`
  - Operations:
    - [`createFunction`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/FunctionEnvelope.tsp#L165) — `PUT` (createOrUpdate)
    - [`createOrUpdateFunctionSecret`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/FunctionEnvelope.tsp#L205) — `PUT` (action)
    - [`deleteFunction`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/FunctionEnvelope.tsp#L181) — `DELETE` (delete)
    - [`deleteFunctionSecret`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/FunctionEnvelope.tsp#L223) — `DELETE` (action)
    - [`getFunction`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/FunctionEnvelope.tsp#L154) — `GET` (read)
    - [`listFunctionKeys`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/FunctionEnvelope.tsp#L243) — `POST` (action)
    - [`listFunctions`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/FunctionEnvelope.tsp#L194) — `GET` (list)
    - [`listFunctionSecrets`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/FunctionEnvelope.tsp#L256) — `POST` (action)

### MAR-4CD4E9ADD56F1DF3

**Operation:** [`Microsoft.Web.ProcessInfos.listInstanceProcessThreads`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/ProcessInfo.tsp#L133)  
**Location:** [`specification/web/resource-manager/Microsoft.Web/AppService/ProcessInfo.tsp:133:3`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/ProcessInfo.tsp#L133)  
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

- [`Microsoft.Web/sites/instances/processes`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/ProcessInfo.tsp#L14)
  - Scope: resource group scope
  - Resource instance path: `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Web/sites/{name}/instances/{instanceId}/processes/{processId}`
  - Operations:
    - [`deleteInstanceProcess`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/ProcessInfo.tsp#L79) — `DELETE` (delete)
    - [`getInstanceProcess`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/ProcessInfo.tsp#L68) — `GET` (read)
    - [`getInstanceProcessDump`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/ProcessInfo.tsp#L103) — `GET` (action)
    - [`listInstanceProcesses`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/ProcessInfo.tsp#L92) — `GET` (list)
    - [`listInstanceProcessThreads`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/ProcessInfo.tsp#L125) — `GET` (action)

### MAR-34FE52C1DD902A4D

**Operation:** [`Microsoft.Web.ProcessInfoOperationGroup.listProcessThreads`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/ProcessInfo.tsp#L233)  
**Location:** [`specification/web/resource-manager/Microsoft.Web/AppService/ProcessInfo.tsp:233:3`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/ProcessInfo.tsp#L233)  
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

- [`Microsoft.Web/sites/processes`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/ProcessInfo.tsp#L14)
  - Scope: resource group scope
  - Resource instance path: `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Web/sites/{name}/processes/{processId}`
  - Operations:
    - [`deleteProcess`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/ProcessInfo.tsp#L179) — `DELETE` (delete)
    - [`getProcess`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/ProcessInfo.tsp#L168) — `GET` (read)
    - [`getProcessDump`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/ProcessInfo.tsp#L203) — `GET` (action)
    - [`listProcesses`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/ProcessInfo.tsp#L192) — `GET` (list)
    - [`listProcessThreads`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/ProcessInfo.tsp#L225) — `GET` (action)

### MAR-5D82C593C5F4BB7E

**Operation:** [`Microsoft.Web.InstanceProcessSlotOperationGroup.listInstanceProcessThreadsSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/ProcessInfo.tsp#L346)  
**Location:** [`specification/web/resource-manager/Microsoft.Web/AppService/ProcessInfo.tsp:346:3`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/ProcessInfo.tsp#L346)  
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

- [`Microsoft.Web/sites/slots/instances/processes`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/ProcessInfo.tsp#L14)
  - Scope: resource group scope
  - Resource instance path: `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Web/sites/{name}/slots/{slot}/instances/{instanceId}/processes/{processId}`
  - Operations:
    - [`deleteInstanceProcessSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/ProcessInfo.tsp#L291) — `DELETE` (delete)
    - [`getInstanceProcessDumpSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/ProcessInfo.tsp#L316) — `GET` (action)
    - [`getInstanceProcessSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/ProcessInfo.tsp#L280) — `GET` (read)
    - [`listInstanceProcessesSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/ProcessInfo.tsp#L304) — `GET` (list)
    - [`listInstanceProcessThreadsSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/ProcessInfo.tsp#L338) — `GET` (action)

### MAR-1B0AD3EA8762F07D

**Operation:** [`Microsoft.Web.ProcessSlotOperationGroup.listProcessThreadsSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/ProcessInfo.tsp#L452)  
**Location:** [`specification/web/resource-manager/Microsoft.Web/AppService/ProcessInfo.tsp:452:3`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/ProcessInfo.tsp#L452)  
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

- [`Microsoft.Web/sites/slots/processes`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/ProcessInfo.tsp#L14)
  - Scope: resource group scope
  - Resource instance path: `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Web/sites/{name}/slots/{slot}/processes/{processId}`
  - Operations:
    - [`deleteProcessSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/ProcessInfo.tsp#L398) — `DELETE` (delete)
    - [`getProcessDumpSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/ProcessInfo.tsp#L422) — `GET` (action)
    - [`getProcessSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/ProcessInfo.tsp#L387) — `GET` (read)
    - [`listProcessesSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/ProcessInfo.tsp#L411) — `GET` (list)
    - [`listProcessThreadsSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/ProcessInfo.tsp#L444) — `GET` (action)

### MAR-92C4ACB01E60907F

**Operation:** [`Microsoft.Web.listAseRegions`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/routes.tsp#L93)  
**Location:** [`specification/web/resource-manager/Microsoft.Web/AppService/routes.tsp:93:4`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/routes.tsp#L93)  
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

### MAR-81F5CE93C674B71C

**Operation:** [`Microsoft.Web.listBillingMeters`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/routes.tsp#L113)  
**Location:** [`specification/web/resource-manager/Microsoft.Web/AppService/routes.tsp:113:4`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/routes.tsp#L113)  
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

### MAR-A20C402A37BEA4FC

**Operation:** [`Microsoft.Web.listCustomHostNameSites`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/routes.tsp#L163)  
**Location:** [`specification/web/resource-manager/Microsoft.Web/AppService/routes.tsp:163:4`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/routes.tsp#L163)  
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

### MAR-9566D4BDF83645A8

**Operation:** [`Microsoft.Web.listGeoRegions`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/routes.tsp#L188)  
**Location:** [`specification/web/resource-manager/Microsoft.Web/AppService/routes.tsp:188:4`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/routes.tsp#L188)  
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

### MAR-3E2708205EF57117

**Operation:** [`Microsoft.Web.listPremierAddOnOffers`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/routes.tsp#L274)  
**Location:** [`specification/web/resource-manager/Microsoft.Web/AppService/routes.tsp:274:4`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/routes.tsp#L274)  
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

### MAR-FE2AA365BBEB0635

**Operation:** [`Microsoft.Web.ProviderOperationGroup.getAvailableStacks`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/routes.tsp#L377)  
**Location:** [`specification/web/resource-manager/Microsoft.Web/AppService/routes.tsp:377:3`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/routes.tsp#L377)  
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

### MAR-006418A1BB755FB0

**Operation:** [`Microsoft.Web.ProviderOperationGroup.getFunctionAppStacks`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/routes.tsp#L396)  
**Location:** [`specification/web/resource-manager/Microsoft.Web/AppService/routes.tsp:396:3`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/routes.tsp#L396)  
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

### MAR-3CBE3102A99C8D48

**Operation:** [`Microsoft.Web.ProviderOperationGroup.getFunctionAppStacksForLocation`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/routes.tsp#L417)  
**Location:** [`specification/web/resource-manager/Microsoft.Web/AppService/routes.tsp:417:3`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/routes.tsp#L417)  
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

### MAR-5FD3A86C8B3A3664

**Operation:** [`Microsoft.Web.ProviderOperationGroup.getWebAppStacksForLocation`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/routes.tsp#L440)  
**Location:** [`specification/web/resource-manager/Microsoft.Web/AppService/routes.tsp:440:3`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/routes.tsp#L440)  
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

### MAR-73945365F27CEFED

**Operation:** [`Microsoft.Web.ProviderOperationGroup.getWebAppStacks`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/routes.tsp#L463)  
**Location:** [`specification/web/resource-manager/Microsoft.Web/AppService/routes.tsp:463:3`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/routes.tsp#L463)  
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

### MAR-309CB9A68C840446

**Operation:** [`Microsoft.Web.ProviderOperationGroup.getAvailableStacksOnPrem`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/routes.tsp#L484)  
**Location:** [`specification/web/resource-manager/Microsoft.Web/AppService/routes.tsp:484:3`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/routes.tsp#L484)  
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

### MAR-7C4F1FA0991A6B39

**Operation:** [`Microsoft.Web.RecommendationsOperationGroup.list`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/routes.tsp#L509)  
**Location:** [`specification/web/resource-manager/Microsoft.Web/AppService/routes.tsp:509:3`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/routes.tsp#L509)  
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

### MAR-9043D697DCA09844

**Operation:** [`Microsoft.Web.ResourceHealthMetadataNonResourceOperationGroup.list`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/routes.tsp#L576)  
**Location:** [`specification/web/resource-manager/Microsoft.Web/AppService/routes.tsp:576:3`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/routes.tsp#L576)  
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

### MAR-04D3B5C3416D0329

**Operation:** [`Microsoft.Web.ResourceHealthMetadataNonResourceOperationGroup.listByResourceGroup`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/routes.tsp#L593)  
**Location:** [`specification/web/resource-manager/Microsoft.Web/AppService/routes.tsp:593:3`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/routes.tsp#L593)  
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

### MAR-A183C38536A801A0

**Operation:** [`Microsoft.Web.Sites.listNetworkSecurityPerimeterConfigurations`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L810)  
**Location:** [`specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp:810:3`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L810)  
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

- [`Microsoft.Web/sites`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L14)
  - Scope: resource group scope
  - Resource instance path: `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Web/sites/{name}`
  - Operations:
    - [`analyzeCustomHostname`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L200) — `GET` (action)
    - [`analyzeCustomHostnameSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1766) — `GET` (action)
    - [`applySlotConfigToProduction`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L220) — `POST` (action)
    - [`applySlotConfigurationSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1787) — `POST` (action)
    - [`backup`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L235) — `POST` (action)
    - [`backupSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1802) — `POST` (action)
    - [`createOneDeployOperation`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L553) — `PUT` (action)
    - [`createOrUpdate`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L118) — `PUT` (createOrUpdate)
    - [`createOrUpdateHostSecret`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L622) — `PUT` (action)
    - [`createOrUpdateHostSecretSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2170) — `PUT` (action)
    - [`delete`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L156) — `DELETE` (delete)
    - [`deleteBackupConfiguration`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L351) — `DELETE` (action)
    - [`deleteBackupConfigurationSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1919) — `DELETE` (action)
    - [`deleteHostSecret`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L649) — `DELETE` (action)
    - [`deleteHostSecretSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2201) — `DELETE` (action)
    - [`deployWorkflowArtifacts`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1434) — `POST` (action)
    - [`deployWorkflowArtifactsSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2892) — `POST` (action)
    - [`disableAllForWebApp`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1526) — `POST` (action)
    - [`discoverBackup`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L526) — `POST` (action)
    - [`discoverBackupSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2104) — `POST` (action)
    - [`generateNewSitePublishingPassword`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1036) — `POST` (action)
    - [`generateNewSitePublishingPasswordSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2490) — `POST` (action)
    - [`get`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L107) — `GET` (read)
    - [`getAuthSettings`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L293) — `POST` (action)
    - [`getAuthSettingsSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1861) — `POST` (action)
    - [`getBackupConfiguration`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L367) — `POST` (action)
    - [`getBackupConfigurationSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1935) — `POST` (action)
    - [`getContainerLogsZip`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L504) — `POST` (action)
    - [`getContainerLogsZipSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2081) — `POST` (action)
    - [`getFunctionsAdminToken`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L569) — `GET` (action)
    - [`getFunctionsAdminTokenSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2117) — `GET` (action)
    - [`getNetworkSecurityPerimeterConfiguration`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L817) — `GET` (action)
    - [`getNetworkTraceOperation`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L842) — `GET` (action)
    - [`getNetworkTraceOperationSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2299) — `GET` (action)
    - [`getNetworkTraceOperationSlotV2`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2442) — `GET` (action)
    - [`getNetworkTraceOperationV2`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L986) — `GET` (action)
    - [`getNetworkTraces`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L966) — `GET` (action)
    - [`getNetworkTracesSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2423) — `GET` (action)
    - [`getNetworkTracesSlotV2`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2471) — `GET` (action)
    - [`getNetworkTracesV2`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1015) — `GET` (action)
    - [`getOneDeployStatus`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L539) — `GET` (action)
    - [`getPrivateLinkResources`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1104) — `GET` (action)
    - [`getPrivateLinkResourcesSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2558) — `GET` (action)
    - [`getSitePhpErrorLogFlag`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1075) — `GET` (action)
    - [`getSitePhpErrorLogFlagSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2529) — `GET` (action)
    - [`getWebSiteContainerLogs`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L482) — `POST` (action)
    - [`getWebSiteContainerLogsSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2058) — `POST` (action)
    - [`isCloneable`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L707) — `POST` (action)
    - [`isCloneableSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2259) — `POST` (action)
    - [`list`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L188) — `GET` (list)
    - [`listApplicationSettings`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L264) — `POST` (action)
    - [`listApplicationSettingsSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1832) — `POST` (action)
    - [`listAzureStorageAccounts`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L322) — `POST` (action)
    - [`listAzureStorageAccountsSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1890) — `POST` (action)
    - [`listByResourceGroup`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1748) — `GET` (list)
    - [`listConnectionStrings`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L396) — `POST` (action)
    - [`listConnectionStringsSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1964) — `POST` (action)
    - [`listHistoryForWebApp`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1466) — `GET` (action)
    - [`listHostKeys`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L583) — `POST` (action)
    - [`listHostKeysSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2131) — `POST` (action)
    - [`listHybridConnections`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L677) — `GET` (action)
    - [`listHybridConnectionsSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2229) — `GET` (action)
    - [`listMetadata`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L425) — `POST` (action)
    - [`listMetadataSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1993) — `POST` (action)
    - [`listNetworkSecurityPerimeterConfigurations`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L800) — `GET` (action)
    - [`listPerfMonCounters`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1053) — `GET` (action)
    - [`listPerfMonCountersSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2507) — `GET` (action)
    - [`listPremierAddOns`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1089) — `GET` (action)
    - [`listPremierAddOnsSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2543) — `GET` (action)
    - [`listPublishingCredentials`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L438) — `POST` (action)
    - [`listPublishingCredentialsSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2006) — `POST` (action)
    - [`listPublishingProfileXmlWithSecrets`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1118) — `POST` (action)
    - [`listPublishingProfileXmlWithSecretsSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2572) — `POST` (action)
    - [`listRecommendedRulesForWebApp`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1496) — `GET` (action)
    - [`listRelayServiceConnections`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L692) — `GET` (action)
    - [`listRelayServiceConnectionsSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2244) — `GET` (action)
    - [`listSiteBackups`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L720) — `POST` (action)
    - [`listSiteBackupsSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2272) — `POST` (action)
    - [`listSitePushSettings`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L469) — `POST` (action)
    - [`listSitePushSettingsSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2045) — `POST` (action)
    - [`listSlotDifferencesFromProduction`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1232) — `POST` (action)
    - [`listSlotDifferencesSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2690) — `POST` (action)
    - [`listSnapshots`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1263) — `GET` (action)
    - [`listSnapshotsFromDRSecondary`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1278) — `GET` (action)
    - [`listSnapshotsFromDRSecondarySlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2736) — `GET` (action)
    - [`listSnapshotsSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2721) — `GET` (action)
    - [`listSyncFunctionTriggers`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L734) — `POST` (action)
    - [`listSyncFunctionTriggersSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2286) — `POST` (action)
    - [`listSyncStatus`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L596) — `POST` (action)
    - [`listSyncStatusSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2144) — `POST` (action)
    - [`listUsages`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1412) — `GET` (action)
    - [`listUsagesSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2870) — `GET` (action)
    - [`listWorkflowsConnections`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1449) — `POST` (action)
    - [`listWorkflowsConnectionsSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2908) — `POST` (action)
    - [`migrateMySql`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L785) — `POST` (action)
    - [`migrateStorage`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L760) — `PUT` (action)
    - [`refreshSiteSilos`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/SiteSilo.tsp#L91) — `POST` (action)
    - [`regenerateAccessKey`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1562) — `POST` (action)
    - [`resetAllFiltersForWebApp`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1542) — `POST` (action)
    - [`resetProductionSlotConfig`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1140) — `POST` (action)
    - [`resetSlotConfigurationSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2594) — `POST` (action)
    - [`restart`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1155) — `POST` (action)
    - [`restartSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2609) — `POST` (action)
    - [`restoreFromBackupBlob`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1184) — `POST` (action)
    - [`restoreFromBackupBlobSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2639) — `POST` (action)
    - [`restoreFromDeletedApp`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1200) — `POST` (action)
    - [`restoreFromDeletedAppSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2656) — `POST` (action)
    - [`restoreSnapshot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1216) — `POST` (action)
    - [`restoreSnapshotSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2673) — `POST` (action)
    - [`start`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1294) — `POST` (action)
    - [`startNetworkTrace`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1309) — `POST` (action)
    - [`startNetworkTraceSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2767) — `POST` (action)
    - [`startSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2752) — `POST` (action)
    - [`startWebSiteNetworkTrace`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L871) — `POST` (action)
    - [`startWebSiteNetworkTraceOperation`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L907) — `POST` (action)
    - [`startWebSiteNetworkTraceOperationSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2364) — `POST` (action)
    - [`startWebSiteNetworkTraceSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2328) — `POST` (action)
    - [`stop`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1353) — `POST` (action)
    - [`stopNetworkTrace`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1368) — `POST` (action)
    - [`stopNetworkTraceSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2825) — `POST` (action)
    - [`stopSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2810) — `POST` (action)
    - [`stopWebSiteNetworkTrace`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L949) — `POST` (action)
    - [`stopWebSiteNetworkTraceSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2406) — `POST` (action)
    - [`swapSlotSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2704) — `POST` (action)
    - [`swapSlotWithProduction`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1246) — `POST` (action)
    - [`syncFunctions`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L609) — `POST` (action)
    - [`syncFunctionsSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2157) — `POST` (action)
    - [`syncFunctionTriggers`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1399) — `POST` (action)
    - [`syncFunctionTriggersSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2857) — `POST` (action)
    - [`syncRepository`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1384) — `POST` (action)
    - [`syncRepositorySlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2842) — `POST` (action)
    - [`update`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L136) — `PATCH` (update)
    - [`updateApplicationSettings`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L248) — `PUT` (action)
    - [`updateApplicationSettingsSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1816) — `PUT` (action)
    - [`updateAuthSettings`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L277) — `PUT` (action)
    - [`updateAuthSettingsSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1845) — `PUT` (action)
    - [`updateAzureStorageAccounts`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L306) — `PUT` (action)
    - [`updateAzureStorageAccountsSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1874) — `PUT` (action)
    - [`updateBackupConfiguration`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L335) — `PUT` (action)
    - [`updateBackupConfigurationSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1903) — `PUT` (action)
    - [`updateConnectionStrings`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L380) — `PUT` (action)
    - [`updateConnectionStringsSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1948) — `PUT` (action)
    - [`updateMachineKey`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L747) — `POST` (action)
    - [`updateMetadata`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L409) — `PUT` (action)
    - [`updateMetadataSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1977) — `PUT` (action)
    - [`updateSitePushSettings`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L453) — `PUT` (action)
    - [`updateSitePushSettingsSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2029) — `PUT` (action)
    - [`validate`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1575) — `POST` (action)

### MAR-00A7A19B8D1A54F4

**Operation:** [`Microsoft.Web.Sites.getNetworkSecurityPerimeterConfiguration`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L828)  
**Location:** [`specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp:828:3`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L828)  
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

- [`Microsoft.Web/sites`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L14)
  - Scope: resource group scope
  - Resource instance path: `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Web/sites/{name}`
  - Operations:
    - [`analyzeCustomHostname`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L200) — `GET` (action)
    - [`analyzeCustomHostnameSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1766) — `GET` (action)
    - [`applySlotConfigToProduction`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L220) — `POST` (action)
    - [`applySlotConfigurationSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1787) — `POST` (action)
    - [`backup`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L235) — `POST` (action)
    - [`backupSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1802) — `POST` (action)
    - [`createOneDeployOperation`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L553) — `PUT` (action)
    - [`createOrUpdate`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L118) — `PUT` (createOrUpdate)
    - [`createOrUpdateHostSecret`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L622) — `PUT` (action)
    - [`createOrUpdateHostSecretSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2170) — `PUT` (action)
    - [`delete`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L156) — `DELETE` (delete)
    - [`deleteBackupConfiguration`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L351) — `DELETE` (action)
    - [`deleteBackupConfigurationSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1919) — `DELETE` (action)
    - [`deleteHostSecret`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L649) — `DELETE` (action)
    - [`deleteHostSecretSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2201) — `DELETE` (action)
    - [`deployWorkflowArtifacts`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1434) — `POST` (action)
    - [`deployWorkflowArtifactsSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2892) — `POST` (action)
    - [`disableAllForWebApp`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1526) — `POST` (action)
    - [`discoverBackup`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L526) — `POST` (action)
    - [`discoverBackupSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2104) — `POST` (action)
    - [`generateNewSitePublishingPassword`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1036) — `POST` (action)
    - [`generateNewSitePublishingPasswordSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2490) — `POST` (action)
    - [`get`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L107) — `GET` (read)
    - [`getAuthSettings`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L293) — `POST` (action)
    - [`getAuthSettingsSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1861) — `POST` (action)
    - [`getBackupConfiguration`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L367) — `POST` (action)
    - [`getBackupConfigurationSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1935) — `POST` (action)
    - [`getContainerLogsZip`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L504) — `POST` (action)
    - [`getContainerLogsZipSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2081) — `POST` (action)
    - [`getFunctionsAdminToken`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L569) — `GET` (action)
    - [`getFunctionsAdminTokenSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2117) — `GET` (action)
    - [`getNetworkSecurityPerimeterConfiguration`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L817) — `GET` (action)
    - [`getNetworkTraceOperation`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L842) — `GET` (action)
    - [`getNetworkTraceOperationSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2299) — `GET` (action)
    - [`getNetworkTraceOperationSlotV2`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2442) — `GET` (action)
    - [`getNetworkTraceOperationV2`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L986) — `GET` (action)
    - [`getNetworkTraces`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L966) — `GET` (action)
    - [`getNetworkTracesSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2423) — `GET` (action)
    - [`getNetworkTracesSlotV2`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2471) — `GET` (action)
    - [`getNetworkTracesV2`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1015) — `GET` (action)
    - [`getOneDeployStatus`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L539) — `GET` (action)
    - [`getPrivateLinkResources`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1104) — `GET` (action)
    - [`getPrivateLinkResourcesSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2558) — `GET` (action)
    - [`getSitePhpErrorLogFlag`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1075) — `GET` (action)
    - [`getSitePhpErrorLogFlagSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2529) — `GET` (action)
    - [`getWebSiteContainerLogs`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L482) — `POST` (action)
    - [`getWebSiteContainerLogsSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2058) — `POST` (action)
    - [`isCloneable`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L707) — `POST` (action)
    - [`isCloneableSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2259) — `POST` (action)
    - [`list`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L188) — `GET` (list)
    - [`listApplicationSettings`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L264) — `POST` (action)
    - [`listApplicationSettingsSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1832) — `POST` (action)
    - [`listAzureStorageAccounts`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L322) — `POST` (action)
    - [`listAzureStorageAccountsSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1890) — `POST` (action)
    - [`listByResourceGroup`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1748) — `GET` (list)
    - [`listConnectionStrings`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L396) — `POST` (action)
    - [`listConnectionStringsSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1964) — `POST` (action)
    - [`listHistoryForWebApp`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1466) — `GET` (action)
    - [`listHostKeys`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L583) — `POST` (action)
    - [`listHostKeysSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2131) — `POST` (action)
    - [`listHybridConnections`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L677) — `GET` (action)
    - [`listHybridConnectionsSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2229) — `GET` (action)
    - [`listMetadata`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L425) — `POST` (action)
    - [`listMetadataSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1993) — `POST` (action)
    - [`listNetworkSecurityPerimeterConfigurations`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L800) — `GET` (action)
    - [`listPerfMonCounters`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1053) — `GET` (action)
    - [`listPerfMonCountersSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2507) — `GET` (action)
    - [`listPremierAddOns`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1089) — `GET` (action)
    - [`listPremierAddOnsSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2543) — `GET` (action)
    - [`listPublishingCredentials`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L438) — `POST` (action)
    - [`listPublishingCredentialsSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2006) — `POST` (action)
    - [`listPublishingProfileXmlWithSecrets`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1118) — `POST` (action)
    - [`listPublishingProfileXmlWithSecretsSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2572) — `POST` (action)
    - [`listRecommendedRulesForWebApp`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1496) — `GET` (action)
    - [`listRelayServiceConnections`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L692) — `GET` (action)
    - [`listRelayServiceConnectionsSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2244) — `GET` (action)
    - [`listSiteBackups`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L720) — `POST` (action)
    - [`listSiteBackupsSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2272) — `POST` (action)
    - [`listSitePushSettings`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L469) — `POST` (action)
    - [`listSitePushSettingsSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2045) — `POST` (action)
    - [`listSlotDifferencesFromProduction`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1232) — `POST` (action)
    - [`listSlotDifferencesSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2690) — `POST` (action)
    - [`listSnapshots`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1263) — `GET` (action)
    - [`listSnapshotsFromDRSecondary`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1278) — `GET` (action)
    - [`listSnapshotsFromDRSecondarySlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2736) — `GET` (action)
    - [`listSnapshotsSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2721) — `GET` (action)
    - [`listSyncFunctionTriggers`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L734) — `POST` (action)
    - [`listSyncFunctionTriggersSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2286) — `POST` (action)
    - [`listSyncStatus`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L596) — `POST` (action)
    - [`listSyncStatusSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2144) — `POST` (action)
    - [`listUsages`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1412) — `GET` (action)
    - [`listUsagesSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2870) — `GET` (action)
    - [`listWorkflowsConnections`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1449) — `POST` (action)
    - [`listWorkflowsConnectionsSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2908) — `POST` (action)
    - [`migrateMySql`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L785) — `POST` (action)
    - [`migrateStorage`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L760) — `PUT` (action)
    - [`refreshSiteSilos`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/SiteSilo.tsp#L91) — `POST` (action)
    - [`regenerateAccessKey`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1562) — `POST` (action)
    - [`resetAllFiltersForWebApp`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1542) — `POST` (action)
    - [`resetProductionSlotConfig`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1140) — `POST` (action)
    - [`resetSlotConfigurationSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2594) — `POST` (action)
    - [`restart`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1155) — `POST` (action)
    - [`restartSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2609) — `POST` (action)
    - [`restoreFromBackupBlob`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1184) — `POST` (action)
    - [`restoreFromBackupBlobSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2639) — `POST` (action)
    - [`restoreFromDeletedApp`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1200) — `POST` (action)
    - [`restoreFromDeletedAppSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2656) — `POST` (action)
    - [`restoreSnapshot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1216) — `POST` (action)
    - [`restoreSnapshotSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2673) — `POST` (action)
    - [`start`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1294) — `POST` (action)
    - [`startNetworkTrace`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1309) — `POST` (action)
    - [`startNetworkTraceSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2767) — `POST` (action)
    - [`startSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2752) — `POST` (action)
    - [`startWebSiteNetworkTrace`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L871) — `POST` (action)
    - [`startWebSiteNetworkTraceOperation`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L907) — `POST` (action)
    - [`startWebSiteNetworkTraceOperationSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2364) — `POST` (action)
    - [`startWebSiteNetworkTraceSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2328) — `POST` (action)
    - [`stop`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1353) — `POST` (action)
    - [`stopNetworkTrace`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1368) — `POST` (action)
    - [`stopNetworkTraceSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2825) — `POST` (action)
    - [`stopSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2810) — `POST` (action)
    - [`stopWebSiteNetworkTrace`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L949) — `POST` (action)
    - [`stopWebSiteNetworkTraceSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2406) — `POST` (action)
    - [`swapSlotSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2704) — `POST` (action)
    - [`swapSlotWithProduction`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1246) — `POST` (action)
    - [`syncFunctions`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L609) — `POST` (action)
    - [`syncFunctionsSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2157) — `POST` (action)
    - [`syncFunctionTriggers`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1399) — `POST` (action)
    - [`syncFunctionTriggersSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2857) — `POST` (action)
    - [`syncRepository`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1384) — `POST` (action)
    - [`syncRepositorySlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2842) — `POST` (action)
    - [`update`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L136) — `PATCH` (update)
    - [`updateApplicationSettings`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L248) — `PUT` (action)
    - [`updateApplicationSettingsSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1816) — `PUT` (action)
    - [`updateAuthSettings`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L277) — `PUT` (action)
    - [`updateAuthSettingsSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1845) — `PUT` (action)
    - [`updateAzureStorageAccounts`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L306) — `PUT` (action)
    - [`updateAzureStorageAccountsSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1874) — `PUT` (action)
    - [`updateBackupConfiguration`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L335) — `PUT` (action)
    - [`updateBackupConfigurationSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1903) — `PUT` (action)
    - [`updateConnectionStrings`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L380) — `PUT` (action)
    - [`updateConnectionStringsSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1948) — `PUT` (action)
    - [`updateMachineKey`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L747) — `POST` (action)
    - [`updateMetadata`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L409) — `PUT` (action)
    - [`updateMetadataSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1977) — `PUT` (action)
    - [`updateSitePushSettings`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L453) — `PUT` (action)
    - [`updateSitePushSettingsSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2029) — `PUT` (action)
    - [`validate`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1575) — `POST` (action)

### MAR-5F6F50F33E5A5B83

**Operation:** [`Microsoft.Web.Sites.getPrivateLinkResources`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1111)  
**Location:** [`specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp:1111:3`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1111)  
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

- [`Microsoft.Web/sites`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L14)
  - Scope: resource group scope
  - Resource instance path: `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Web/sites/{name}`
  - Operations:
    - [`analyzeCustomHostname`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L200) — `GET` (action)
    - [`analyzeCustomHostnameSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1766) — `GET` (action)
    - [`applySlotConfigToProduction`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L220) — `POST` (action)
    - [`applySlotConfigurationSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1787) — `POST` (action)
    - [`backup`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L235) — `POST` (action)
    - [`backupSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1802) — `POST` (action)
    - [`createOneDeployOperation`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L553) — `PUT` (action)
    - [`createOrUpdate`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L118) — `PUT` (createOrUpdate)
    - [`createOrUpdateHostSecret`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L622) — `PUT` (action)
    - [`createOrUpdateHostSecretSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2170) — `PUT` (action)
    - [`delete`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L156) — `DELETE` (delete)
    - [`deleteBackupConfiguration`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L351) — `DELETE` (action)
    - [`deleteBackupConfigurationSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1919) — `DELETE` (action)
    - [`deleteHostSecret`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L649) — `DELETE` (action)
    - [`deleteHostSecretSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2201) — `DELETE` (action)
    - [`deployWorkflowArtifacts`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1434) — `POST` (action)
    - [`deployWorkflowArtifactsSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2892) — `POST` (action)
    - [`disableAllForWebApp`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1526) — `POST` (action)
    - [`discoverBackup`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L526) — `POST` (action)
    - [`discoverBackupSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2104) — `POST` (action)
    - [`generateNewSitePublishingPassword`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1036) — `POST` (action)
    - [`generateNewSitePublishingPasswordSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2490) — `POST` (action)
    - [`get`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L107) — `GET` (read)
    - [`getAuthSettings`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L293) — `POST` (action)
    - [`getAuthSettingsSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1861) — `POST` (action)
    - [`getBackupConfiguration`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L367) — `POST` (action)
    - [`getBackupConfigurationSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1935) — `POST` (action)
    - [`getContainerLogsZip`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L504) — `POST` (action)
    - [`getContainerLogsZipSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2081) — `POST` (action)
    - [`getFunctionsAdminToken`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L569) — `GET` (action)
    - [`getFunctionsAdminTokenSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2117) — `GET` (action)
    - [`getNetworkSecurityPerimeterConfiguration`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L817) — `GET` (action)
    - [`getNetworkTraceOperation`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L842) — `GET` (action)
    - [`getNetworkTraceOperationSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2299) — `GET` (action)
    - [`getNetworkTraceOperationSlotV2`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2442) — `GET` (action)
    - [`getNetworkTraceOperationV2`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L986) — `GET` (action)
    - [`getNetworkTraces`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L966) — `GET` (action)
    - [`getNetworkTracesSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2423) — `GET` (action)
    - [`getNetworkTracesSlotV2`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2471) — `GET` (action)
    - [`getNetworkTracesV2`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1015) — `GET` (action)
    - [`getOneDeployStatus`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L539) — `GET` (action)
    - [`getPrivateLinkResources`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1104) — `GET` (action)
    - [`getPrivateLinkResourcesSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2558) — `GET` (action)
    - [`getSitePhpErrorLogFlag`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1075) — `GET` (action)
    - [`getSitePhpErrorLogFlagSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2529) — `GET` (action)
    - [`getWebSiteContainerLogs`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L482) — `POST` (action)
    - [`getWebSiteContainerLogsSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2058) — `POST` (action)
    - [`isCloneable`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L707) — `POST` (action)
    - [`isCloneableSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2259) — `POST` (action)
    - [`list`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L188) — `GET` (list)
    - [`listApplicationSettings`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L264) — `POST` (action)
    - [`listApplicationSettingsSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1832) — `POST` (action)
    - [`listAzureStorageAccounts`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L322) — `POST` (action)
    - [`listAzureStorageAccountsSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1890) — `POST` (action)
    - [`listByResourceGroup`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1748) — `GET` (list)
    - [`listConnectionStrings`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L396) — `POST` (action)
    - [`listConnectionStringsSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1964) — `POST` (action)
    - [`listHistoryForWebApp`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1466) — `GET` (action)
    - [`listHostKeys`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L583) — `POST` (action)
    - [`listHostKeysSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2131) — `POST` (action)
    - [`listHybridConnections`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L677) — `GET` (action)
    - [`listHybridConnectionsSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2229) — `GET` (action)
    - [`listMetadata`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L425) — `POST` (action)
    - [`listMetadataSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1993) — `POST` (action)
    - [`listNetworkSecurityPerimeterConfigurations`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L800) — `GET` (action)
    - [`listPerfMonCounters`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1053) — `GET` (action)
    - [`listPerfMonCountersSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2507) — `GET` (action)
    - [`listPremierAddOns`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1089) — `GET` (action)
    - [`listPremierAddOnsSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2543) — `GET` (action)
    - [`listPublishingCredentials`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L438) — `POST` (action)
    - [`listPublishingCredentialsSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2006) — `POST` (action)
    - [`listPublishingProfileXmlWithSecrets`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1118) — `POST` (action)
    - [`listPublishingProfileXmlWithSecretsSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2572) — `POST` (action)
    - [`listRecommendedRulesForWebApp`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1496) — `GET` (action)
    - [`listRelayServiceConnections`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L692) — `GET` (action)
    - [`listRelayServiceConnectionsSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2244) — `GET` (action)
    - [`listSiteBackups`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L720) — `POST` (action)
    - [`listSiteBackupsSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2272) — `POST` (action)
    - [`listSitePushSettings`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L469) — `POST` (action)
    - [`listSitePushSettingsSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2045) — `POST` (action)
    - [`listSlotDifferencesFromProduction`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1232) — `POST` (action)
    - [`listSlotDifferencesSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2690) — `POST` (action)
    - [`listSnapshots`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1263) — `GET` (action)
    - [`listSnapshotsFromDRSecondary`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1278) — `GET` (action)
    - [`listSnapshotsFromDRSecondarySlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2736) — `GET` (action)
    - [`listSnapshotsSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2721) — `GET` (action)
    - [`listSyncFunctionTriggers`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L734) — `POST` (action)
    - [`listSyncFunctionTriggersSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2286) — `POST` (action)
    - [`listSyncStatus`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L596) — `POST` (action)
    - [`listSyncStatusSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2144) — `POST` (action)
    - [`listUsages`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1412) — `GET` (action)
    - [`listUsagesSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2870) — `GET` (action)
    - [`listWorkflowsConnections`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1449) — `POST` (action)
    - [`listWorkflowsConnectionsSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2908) — `POST` (action)
    - [`migrateMySql`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L785) — `POST` (action)
    - [`migrateStorage`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L760) — `PUT` (action)
    - [`refreshSiteSilos`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/SiteSilo.tsp#L91) — `POST` (action)
    - [`regenerateAccessKey`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1562) — `POST` (action)
    - [`resetAllFiltersForWebApp`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1542) — `POST` (action)
    - [`resetProductionSlotConfig`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1140) — `POST` (action)
    - [`resetSlotConfigurationSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2594) — `POST` (action)
    - [`restart`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1155) — `POST` (action)
    - [`restartSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2609) — `POST` (action)
    - [`restoreFromBackupBlob`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1184) — `POST` (action)
    - [`restoreFromBackupBlobSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2639) — `POST` (action)
    - [`restoreFromDeletedApp`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1200) — `POST` (action)
    - [`restoreFromDeletedAppSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2656) — `POST` (action)
    - [`restoreSnapshot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1216) — `POST` (action)
    - [`restoreSnapshotSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2673) — `POST` (action)
    - [`start`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1294) — `POST` (action)
    - [`startNetworkTrace`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1309) — `POST` (action)
    - [`startNetworkTraceSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2767) — `POST` (action)
    - [`startSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2752) — `POST` (action)
    - [`startWebSiteNetworkTrace`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L871) — `POST` (action)
    - [`startWebSiteNetworkTraceOperation`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L907) — `POST` (action)
    - [`startWebSiteNetworkTraceOperationSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2364) — `POST` (action)
    - [`startWebSiteNetworkTraceSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2328) — `POST` (action)
    - [`stop`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1353) — `POST` (action)
    - [`stopNetworkTrace`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1368) — `POST` (action)
    - [`stopNetworkTraceSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2825) — `POST` (action)
    - [`stopSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2810) — `POST` (action)
    - [`stopWebSiteNetworkTrace`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L949) — `POST` (action)
    - [`stopWebSiteNetworkTraceSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2406) — `POST` (action)
    - [`swapSlotSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2704) — `POST` (action)
    - [`swapSlotWithProduction`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1246) — `POST` (action)
    - [`syncFunctions`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L609) — `POST` (action)
    - [`syncFunctionsSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2157) — `POST` (action)
    - [`syncFunctionTriggers`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1399) — `POST` (action)
    - [`syncFunctionTriggersSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2857) — `POST` (action)
    - [`syncRepository`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1384) — `POST` (action)
    - [`syncRepositorySlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2842) — `POST` (action)
    - [`update`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L136) — `PATCH` (update)
    - [`updateApplicationSettings`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L248) — `PUT` (action)
    - [`updateApplicationSettingsSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1816) — `PUT` (action)
    - [`updateAuthSettings`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L277) — `PUT` (action)
    - [`updateAuthSettingsSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1845) — `PUT` (action)
    - [`updateAzureStorageAccounts`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L306) — `PUT` (action)
    - [`updateAzureStorageAccountsSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1874) — `PUT` (action)
    - [`updateBackupConfiguration`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L335) — `PUT` (action)
    - [`updateBackupConfigurationSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1903) — `PUT` (action)
    - [`updateConnectionStrings`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L380) — `PUT` (action)
    - [`updateConnectionStringsSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1948) — `PUT` (action)
    - [`updateMachineKey`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L747) — `POST` (action)
    - [`updateMetadata`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L409) — `PUT` (action)
    - [`updateMetadataSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1977) — `PUT` (action)
    - [`updateSitePushSettings`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L453) — `PUT` (action)
    - [`updateSitePushSettingsSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2029) — `PUT` (action)
    - [`validate`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1575) — `POST` (action)

### MAR-139CBF01DA2E2928

**Operation:** [`Microsoft.Web.Sites.listSnapshots`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1271)  
**Location:** [`specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp:1271:3`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1271)  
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

- [`Microsoft.Web/sites`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L14)
  - Scope: resource group scope
  - Resource instance path: `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Web/sites/{name}`
  - Operations:
    - [`analyzeCustomHostname`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L200) — `GET` (action)
    - [`analyzeCustomHostnameSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1766) — `GET` (action)
    - [`applySlotConfigToProduction`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L220) — `POST` (action)
    - [`applySlotConfigurationSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1787) — `POST` (action)
    - [`backup`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L235) — `POST` (action)
    - [`backupSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1802) — `POST` (action)
    - [`createOneDeployOperation`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L553) — `PUT` (action)
    - [`createOrUpdate`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L118) — `PUT` (createOrUpdate)
    - [`createOrUpdateHostSecret`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L622) — `PUT` (action)
    - [`createOrUpdateHostSecretSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2170) — `PUT` (action)
    - [`delete`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L156) — `DELETE` (delete)
    - [`deleteBackupConfiguration`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L351) — `DELETE` (action)
    - [`deleteBackupConfigurationSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1919) — `DELETE` (action)
    - [`deleteHostSecret`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L649) — `DELETE` (action)
    - [`deleteHostSecretSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2201) — `DELETE` (action)
    - [`deployWorkflowArtifacts`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1434) — `POST` (action)
    - [`deployWorkflowArtifactsSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2892) — `POST` (action)
    - [`disableAllForWebApp`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1526) — `POST` (action)
    - [`discoverBackup`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L526) — `POST` (action)
    - [`discoverBackupSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2104) — `POST` (action)
    - [`generateNewSitePublishingPassword`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1036) — `POST` (action)
    - [`generateNewSitePublishingPasswordSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2490) — `POST` (action)
    - [`get`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L107) — `GET` (read)
    - [`getAuthSettings`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L293) — `POST` (action)
    - [`getAuthSettingsSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1861) — `POST` (action)
    - [`getBackupConfiguration`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L367) — `POST` (action)
    - [`getBackupConfigurationSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1935) — `POST` (action)
    - [`getContainerLogsZip`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L504) — `POST` (action)
    - [`getContainerLogsZipSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2081) — `POST` (action)
    - [`getFunctionsAdminToken`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L569) — `GET` (action)
    - [`getFunctionsAdminTokenSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2117) — `GET` (action)
    - [`getNetworkSecurityPerimeterConfiguration`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L817) — `GET` (action)
    - [`getNetworkTraceOperation`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L842) — `GET` (action)
    - [`getNetworkTraceOperationSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2299) — `GET` (action)
    - [`getNetworkTraceOperationSlotV2`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2442) — `GET` (action)
    - [`getNetworkTraceOperationV2`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L986) — `GET` (action)
    - [`getNetworkTraces`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L966) — `GET` (action)
    - [`getNetworkTracesSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2423) — `GET` (action)
    - [`getNetworkTracesSlotV2`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2471) — `GET` (action)
    - [`getNetworkTracesV2`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1015) — `GET` (action)
    - [`getOneDeployStatus`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L539) — `GET` (action)
    - [`getPrivateLinkResources`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1104) — `GET` (action)
    - [`getPrivateLinkResourcesSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2558) — `GET` (action)
    - [`getSitePhpErrorLogFlag`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1075) — `GET` (action)
    - [`getSitePhpErrorLogFlagSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2529) — `GET` (action)
    - [`getWebSiteContainerLogs`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L482) — `POST` (action)
    - [`getWebSiteContainerLogsSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2058) — `POST` (action)
    - [`isCloneable`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L707) — `POST` (action)
    - [`isCloneableSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2259) — `POST` (action)
    - [`list`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L188) — `GET` (list)
    - [`listApplicationSettings`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L264) — `POST` (action)
    - [`listApplicationSettingsSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1832) — `POST` (action)
    - [`listAzureStorageAccounts`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L322) — `POST` (action)
    - [`listAzureStorageAccountsSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1890) — `POST` (action)
    - [`listByResourceGroup`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1748) — `GET` (list)
    - [`listConnectionStrings`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L396) — `POST` (action)
    - [`listConnectionStringsSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1964) — `POST` (action)
    - [`listHistoryForWebApp`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1466) — `GET` (action)
    - [`listHostKeys`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L583) — `POST` (action)
    - [`listHostKeysSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2131) — `POST` (action)
    - [`listHybridConnections`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L677) — `GET` (action)
    - [`listHybridConnectionsSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2229) — `GET` (action)
    - [`listMetadata`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L425) — `POST` (action)
    - [`listMetadataSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1993) — `POST` (action)
    - [`listNetworkSecurityPerimeterConfigurations`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L800) — `GET` (action)
    - [`listPerfMonCounters`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1053) — `GET` (action)
    - [`listPerfMonCountersSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2507) — `GET` (action)
    - [`listPremierAddOns`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1089) — `GET` (action)
    - [`listPremierAddOnsSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2543) — `GET` (action)
    - [`listPublishingCredentials`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L438) — `POST` (action)
    - [`listPublishingCredentialsSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2006) — `POST` (action)
    - [`listPublishingProfileXmlWithSecrets`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1118) — `POST` (action)
    - [`listPublishingProfileXmlWithSecretsSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2572) — `POST` (action)
    - [`listRecommendedRulesForWebApp`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1496) — `GET` (action)
    - [`listRelayServiceConnections`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L692) — `GET` (action)
    - [`listRelayServiceConnectionsSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2244) — `GET` (action)
    - [`listSiteBackups`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L720) — `POST` (action)
    - [`listSiteBackupsSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2272) — `POST` (action)
    - [`listSitePushSettings`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L469) — `POST` (action)
    - [`listSitePushSettingsSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2045) — `POST` (action)
    - [`listSlotDifferencesFromProduction`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1232) — `POST` (action)
    - [`listSlotDifferencesSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2690) — `POST` (action)
    - [`listSnapshots`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1263) — `GET` (action)
    - [`listSnapshotsFromDRSecondary`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1278) — `GET` (action)
    - [`listSnapshotsFromDRSecondarySlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2736) — `GET` (action)
    - [`listSnapshotsSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2721) — `GET` (action)
    - [`listSyncFunctionTriggers`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L734) — `POST` (action)
    - [`listSyncFunctionTriggersSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2286) — `POST` (action)
    - [`listSyncStatus`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L596) — `POST` (action)
    - [`listSyncStatusSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2144) — `POST` (action)
    - [`listUsages`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1412) — `GET` (action)
    - [`listUsagesSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2870) — `GET` (action)
    - [`listWorkflowsConnections`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1449) — `POST` (action)
    - [`listWorkflowsConnectionsSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2908) — `POST` (action)
    - [`migrateMySql`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L785) — `POST` (action)
    - [`migrateStorage`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L760) — `PUT` (action)
    - [`refreshSiteSilos`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/SiteSilo.tsp#L91) — `POST` (action)
    - [`regenerateAccessKey`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1562) — `POST` (action)
    - [`resetAllFiltersForWebApp`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1542) — `POST` (action)
    - [`resetProductionSlotConfig`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1140) — `POST` (action)
    - [`resetSlotConfigurationSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2594) — `POST` (action)
    - [`restart`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1155) — `POST` (action)
    - [`restartSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2609) — `POST` (action)
    - [`restoreFromBackupBlob`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1184) — `POST` (action)
    - [`restoreFromBackupBlobSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2639) — `POST` (action)
    - [`restoreFromDeletedApp`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1200) — `POST` (action)
    - [`restoreFromDeletedAppSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2656) — `POST` (action)
    - [`restoreSnapshot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1216) — `POST` (action)
    - [`restoreSnapshotSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2673) — `POST` (action)
    - [`start`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1294) — `POST` (action)
    - [`startNetworkTrace`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1309) — `POST` (action)
    - [`startNetworkTraceSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2767) — `POST` (action)
    - [`startSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2752) — `POST` (action)
    - [`startWebSiteNetworkTrace`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L871) — `POST` (action)
    - [`startWebSiteNetworkTraceOperation`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L907) — `POST` (action)
    - [`startWebSiteNetworkTraceOperationSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2364) — `POST` (action)
    - [`startWebSiteNetworkTraceSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2328) — `POST` (action)
    - [`stop`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1353) — `POST` (action)
    - [`stopNetworkTrace`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1368) — `POST` (action)
    - [`stopNetworkTraceSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2825) — `POST` (action)
    - [`stopSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2810) — `POST` (action)
    - [`stopWebSiteNetworkTrace`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L949) — `POST` (action)
    - [`stopWebSiteNetworkTraceSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2406) — `POST` (action)
    - [`swapSlotSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2704) — `POST` (action)
    - [`swapSlotWithProduction`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1246) — `POST` (action)
    - [`syncFunctions`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L609) — `POST` (action)
    - [`syncFunctionsSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2157) — `POST` (action)
    - [`syncFunctionTriggers`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1399) — `POST` (action)
    - [`syncFunctionTriggersSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2857) — `POST` (action)
    - [`syncRepository`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1384) — `POST` (action)
    - [`syncRepositorySlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2842) — `POST` (action)
    - [`update`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L136) — `PATCH` (update)
    - [`updateApplicationSettings`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L248) — `PUT` (action)
    - [`updateApplicationSettingsSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1816) — `PUT` (action)
    - [`updateAuthSettings`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L277) — `PUT` (action)
    - [`updateAuthSettingsSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1845) — `PUT` (action)
    - [`updateAzureStorageAccounts`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L306) — `PUT` (action)
    - [`updateAzureStorageAccountsSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1874) — `PUT` (action)
    - [`updateBackupConfiguration`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L335) — `PUT` (action)
    - [`updateBackupConfigurationSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1903) — `PUT` (action)
    - [`updateConnectionStrings`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L380) — `PUT` (action)
    - [`updateConnectionStringsSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1948) — `PUT` (action)
    - [`updateMachineKey`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L747) — `POST` (action)
    - [`updateMetadata`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L409) — `PUT` (action)
    - [`updateMetadataSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1977) — `PUT` (action)
    - [`updateSitePushSettings`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L453) — `PUT` (action)
    - [`updateSitePushSettingsSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2029) — `PUT` (action)
    - [`validate`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1575) — `POST` (action)

### MAR-9081943D87291DFB

**Operation:** [`Microsoft.Web.Sites.listSnapshotsFromDRSecondary`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1287)  
**Location:** [`specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp:1287:3`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1287)  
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

- [`Microsoft.Web/sites`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L14)
  - Scope: resource group scope
  - Resource instance path: `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Web/sites/{name}`
  - Operations:
    - [`analyzeCustomHostname`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L200) — `GET` (action)
    - [`analyzeCustomHostnameSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1766) — `GET` (action)
    - [`applySlotConfigToProduction`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L220) — `POST` (action)
    - [`applySlotConfigurationSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1787) — `POST` (action)
    - [`backup`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L235) — `POST` (action)
    - [`backupSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1802) — `POST` (action)
    - [`createOneDeployOperation`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L553) — `PUT` (action)
    - [`createOrUpdate`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L118) — `PUT` (createOrUpdate)
    - [`createOrUpdateHostSecret`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L622) — `PUT` (action)
    - [`createOrUpdateHostSecretSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2170) — `PUT` (action)
    - [`delete`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L156) — `DELETE` (delete)
    - [`deleteBackupConfiguration`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L351) — `DELETE` (action)
    - [`deleteBackupConfigurationSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1919) — `DELETE` (action)
    - [`deleteHostSecret`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L649) — `DELETE` (action)
    - [`deleteHostSecretSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2201) — `DELETE` (action)
    - [`deployWorkflowArtifacts`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1434) — `POST` (action)
    - [`deployWorkflowArtifactsSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2892) — `POST` (action)
    - [`disableAllForWebApp`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1526) — `POST` (action)
    - [`discoverBackup`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L526) — `POST` (action)
    - [`discoverBackupSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2104) — `POST` (action)
    - [`generateNewSitePublishingPassword`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1036) — `POST` (action)
    - [`generateNewSitePublishingPasswordSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2490) — `POST` (action)
    - [`get`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L107) — `GET` (read)
    - [`getAuthSettings`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L293) — `POST` (action)
    - [`getAuthSettingsSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1861) — `POST` (action)
    - [`getBackupConfiguration`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L367) — `POST` (action)
    - [`getBackupConfigurationSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1935) — `POST` (action)
    - [`getContainerLogsZip`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L504) — `POST` (action)
    - [`getContainerLogsZipSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2081) — `POST` (action)
    - [`getFunctionsAdminToken`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L569) — `GET` (action)
    - [`getFunctionsAdminTokenSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2117) — `GET` (action)
    - [`getNetworkSecurityPerimeterConfiguration`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L817) — `GET` (action)
    - [`getNetworkTraceOperation`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L842) — `GET` (action)
    - [`getNetworkTraceOperationSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2299) — `GET` (action)
    - [`getNetworkTraceOperationSlotV2`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2442) — `GET` (action)
    - [`getNetworkTraceOperationV2`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L986) — `GET` (action)
    - [`getNetworkTraces`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L966) — `GET` (action)
    - [`getNetworkTracesSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2423) — `GET` (action)
    - [`getNetworkTracesSlotV2`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2471) — `GET` (action)
    - [`getNetworkTracesV2`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1015) — `GET` (action)
    - [`getOneDeployStatus`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L539) — `GET` (action)
    - [`getPrivateLinkResources`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1104) — `GET` (action)
    - [`getPrivateLinkResourcesSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2558) — `GET` (action)
    - [`getSitePhpErrorLogFlag`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1075) — `GET` (action)
    - [`getSitePhpErrorLogFlagSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2529) — `GET` (action)
    - [`getWebSiteContainerLogs`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L482) — `POST` (action)
    - [`getWebSiteContainerLogsSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2058) — `POST` (action)
    - [`isCloneable`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L707) — `POST` (action)
    - [`isCloneableSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2259) — `POST` (action)
    - [`list`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L188) — `GET` (list)
    - [`listApplicationSettings`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L264) — `POST` (action)
    - [`listApplicationSettingsSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1832) — `POST` (action)
    - [`listAzureStorageAccounts`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L322) — `POST` (action)
    - [`listAzureStorageAccountsSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1890) — `POST` (action)
    - [`listByResourceGroup`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1748) — `GET` (list)
    - [`listConnectionStrings`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L396) — `POST` (action)
    - [`listConnectionStringsSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1964) — `POST` (action)
    - [`listHistoryForWebApp`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1466) — `GET` (action)
    - [`listHostKeys`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L583) — `POST` (action)
    - [`listHostKeysSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2131) — `POST` (action)
    - [`listHybridConnections`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L677) — `GET` (action)
    - [`listHybridConnectionsSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2229) — `GET` (action)
    - [`listMetadata`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L425) — `POST` (action)
    - [`listMetadataSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1993) — `POST` (action)
    - [`listNetworkSecurityPerimeterConfigurations`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L800) — `GET` (action)
    - [`listPerfMonCounters`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1053) — `GET` (action)
    - [`listPerfMonCountersSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2507) — `GET` (action)
    - [`listPremierAddOns`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1089) — `GET` (action)
    - [`listPremierAddOnsSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2543) — `GET` (action)
    - [`listPublishingCredentials`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L438) — `POST` (action)
    - [`listPublishingCredentialsSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2006) — `POST` (action)
    - [`listPublishingProfileXmlWithSecrets`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1118) — `POST` (action)
    - [`listPublishingProfileXmlWithSecretsSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2572) — `POST` (action)
    - [`listRecommendedRulesForWebApp`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1496) — `GET` (action)
    - [`listRelayServiceConnections`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L692) — `GET` (action)
    - [`listRelayServiceConnectionsSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2244) — `GET` (action)
    - [`listSiteBackups`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L720) — `POST` (action)
    - [`listSiteBackupsSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2272) — `POST` (action)
    - [`listSitePushSettings`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L469) — `POST` (action)
    - [`listSitePushSettingsSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2045) — `POST` (action)
    - [`listSlotDifferencesFromProduction`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1232) — `POST` (action)
    - [`listSlotDifferencesSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2690) — `POST` (action)
    - [`listSnapshots`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1263) — `GET` (action)
    - [`listSnapshotsFromDRSecondary`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1278) — `GET` (action)
    - [`listSnapshotsFromDRSecondarySlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2736) — `GET` (action)
    - [`listSnapshotsSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2721) — `GET` (action)
    - [`listSyncFunctionTriggers`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L734) — `POST` (action)
    - [`listSyncFunctionTriggersSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2286) — `POST` (action)
    - [`listSyncStatus`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L596) — `POST` (action)
    - [`listSyncStatusSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2144) — `POST` (action)
    - [`listUsages`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1412) — `GET` (action)
    - [`listUsagesSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2870) — `GET` (action)
    - [`listWorkflowsConnections`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1449) — `POST` (action)
    - [`listWorkflowsConnectionsSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2908) — `POST` (action)
    - [`migrateMySql`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L785) — `POST` (action)
    - [`migrateStorage`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L760) — `PUT` (action)
    - [`refreshSiteSilos`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/SiteSilo.tsp#L91) — `POST` (action)
    - [`regenerateAccessKey`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1562) — `POST` (action)
    - [`resetAllFiltersForWebApp`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1542) — `POST` (action)
    - [`resetProductionSlotConfig`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1140) — `POST` (action)
    - [`resetSlotConfigurationSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2594) — `POST` (action)
    - [`restart`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1155) — `POST` (action)
    - [`restartSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2609) — `POST` (action)
    - [`restoreFromBackupBlob`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1184) — `POST` (action)
    - [`restoreFromBackupBlobSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2639) — `POST` (action)
    - [`restoreFromDeletedApp`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1200) — `POST` (action)
    - [`restoreFromDeletedAppSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2656) — `POST` (action)
    - [`restoreSnapshot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1216) — `POST` (action)
    - [`restoreSnapshotSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2673) — `POST` (action)
    - [`start`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1294) — `POST` (action)
    - [`startNetworkTrace`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1309) — `POST` (action)
    - [`startNetworkTraceSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2767) — `POST` (action)
    - [`startSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2752) — `POST` (action)
    - [`startWebSiteNetworkTrace`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L871) — `POST` (action)
    - [`startWebSiteNetworkTraceOperation`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L907) — `POST` (action)
    - [`startWebSiteNetworkTraceOperationSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2364) — `POST` (action)
    - [`startWebSiteNetworkTraceSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2328) — `POST` (action)
    - [`stop`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1353) — `POST` (action)
    - [`stopNetworkTrace`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1368) — `POST` (action)
    - [`stopNetworkTraceSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2825) — `POST` (action)
    - [`stopSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2810) — `POST` (action)
    - [`stopWebSiteNetworkTrace`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L949) — `POST` (action)
    - [`stopWebSiteNetworkTraceSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2406) — `POST` (action)
    - [`swapSlotSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2704) — `POST` (action)
    - [`swapSlotWithProduction`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1246) — `POST` (action)
    - [`syncFunctions`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L609) — `POST` (action)
    - [`syncFunctionsSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2157) — `POST` (action)
    - [`syncFunctionTriggers`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1399) — `POST` (action)
    - [`syncFunctionTriggersSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2857) — `POST` (action)
    - [`syncRepository`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1384) — `POST` (action)
    - [`syncRepositorySlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2842) — `POST` (action)
    - [`update`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L136) — `PATCH` (update)
    - [`updateApplicationSettings`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L248) — `PUT` (action)
    - [`updateApplicationSettingsSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1816) — `PUT` (action)
    - [`updateAuthSettings`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L277) — `PUT` (action)
    - [`updateAuthSettingsSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1845) — `PUT` (action)
    - [`updateAzureStorageAccounts`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L306) — `PUT` (action)
    - [`updateAzureStorageAccountsSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1874) — `PUT` (action)
    - [`updateBackupConfiguration`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L335) — `PUT` (action)
    - [`updateBackupConfigurationSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1903) — `PUT` (action)
    - [`updateConnectionStrings`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L380) — `PUT` (action)
    - [`updateConnectionStringsSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1948) — `PUT` (action)
    - [`updateMachineKey`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L747) — `POST` (action)
    - [`updateMetadata`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L409) — `PUT` (action)
    - [`updateMetadataSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1977) — `PUT` (action)
    - [`updateSitePushSettings`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L453) — `PUT` (action)
    - [`updateSitePushSettingsSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2029) — `PUT` (action)
    - [`validate`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1575) — `POST` (action)

### MAR-046F2014E330323A

**Operation:** [`Microsoft.Web.SiteRecommendations.listHistoryForWebApp`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1476)  
**Location:** [`specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp:1476:3`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1476)  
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

- [`Microsoft.Web/sites`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L14)
  - Scope: resource group scope
  - Resource instance path: `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Web/sites/{name}`
  - Operations:
    - [`analyzeCustomHostname`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L200) — `GET` (action)
    - [`analyzeCustomHostnameSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1766) — `GET` (action)
    - [`applySlotConfigToProduction`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L220) — `POST` (action)
    - [`applySlotConfigurationSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1787) — `POST` (action)
    - [`backup`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L235) — `POST` (action)
    - [`backupSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1802) — `POST` (action)
    - [`createOneDeployOperation`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L553) — `PUT` (action)
    - [`createOrUpdate`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L118) — `PUT` (createOrUpdate)
    - [`createOrUpdateHostSecret`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L622) — `PUT` (action)
    - [`createOrUpdateHostSecretSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2170) — `PUT` (action)
    - [`delete`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L156) — `DELETE` (delete)
    - [`deleteBackupConfiguration`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L351) — `DELETE` (action)
    - [`deleteBackupConfigurationSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1919) — `DELETE` (action)
    - [`deleteHostSecret`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L649) — `DELETE` (action)
    - [`deleteHostSecretSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2201) — `DELETE` (action)
    - [`deployWorkflowArtifacts`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1434) — `POST` (action)
    - [`deployWorkflowArtifactsSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2892) — `POST` (action)
    - [`disableAllForWebApp`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1526) — `POST` (action)
    - [`discoverBackup`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L526) — `POST` (action)
    - [`discoverBackupSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2104) — `POST` (action)
    - [`generateNewSitePublishingPassword`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1036) — `POST` (action)
    - [`generateNewSitePublishingPasswordSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2490) — `POST` (action)
    - [`get`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L107) — `GET` (read)
    - [`getAuthSettings`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L293) — `POST` (action)
    - [`getAuthSettingsSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1861) — `POST` (action)
    - [`getBackupConfiguration`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L367) — `POST` (action)
    - [`getBackupConfigurationSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1935) — `POST` (action)
    - [`getContainerLogsZip`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L504) — `POST` (action)
    - [`getContainerLogsZipSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2081) — `POST` (action)
    - [`getFunctionsAdminToken`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L569) — `GET` (action)
    - [`getFunctionsAdminTokenSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2117) — `GET` (action)
    - [`getNetworkSecurityPerimeterConfiguration`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L817) — `GET` (action)
    - [`getNetworkTraceOperation`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L842) — `GET` (action)
    - [`getNetworkTraceOperationSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2299) — `GET` (action)
    - [`getNetworkTraceOperationSlotV2`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2442) — `GET` (action)
    - [`getNetworkTraceOperationV2`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L986) — `GET` (action)
    - [`getNetworkTraces`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L966) — `GET` (action)
    - [`getNetworkTracesSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2423) — `GET` (action)
    - [`getNetworkTracesSlotV2`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2471) — `GET` (action)
    - [`getNetworkTracesV2`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1015) — `GET` (action)
    - [`getOneDeployStatus`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L539) — `GET` (action)
    - [`getPrivateLinkResources`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1104) — `GET` (action)
    - [`getPrivateLinkResourcesSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2558) — `GET` (action)
    - [`getSitePhpErrorLogFlag`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1075) — `GET` (action)
    - [`getSitePhpErrorLogFlagSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2529) — `GET` (action)
    - [`getWebSiteContainerLogs`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L482) — `POST` (action)
    - [`getWebSiteContainerLogsSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2058) — `POST` (action)
    - [`isCloneable`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L707) — `POST` (action)
    - [`isCloneableSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2259) — `POST` (action)
    - [`list`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L188) — `GET` (list)
    - [`listApplicationSettings`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L264) — `POST` (action)
    - [`listApplicationSettingsSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1832) — `POST` (action)
    - [`listAzureStorageAccounts`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L322) — `POST` (action)
    - [`listAzureStorageAccountsSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1890) — `POST` (action)
    - [`listByResourceGroup`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1748) — `GET` (list)
    - [`listConnectionStrings`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L396) — `POST` (action)
    - [`listConnectionStringsSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1964) — `POST` (action)
    - [`listHistoryForWebApp`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1466) — `GET` (action)
    - [`listHostKeys`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L583) — `POST` (action)
    - [`listHostKeysSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2131) — `POST` (action)
    - [`listHybridConnections`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L677) — `GET` (action)
    - [`listHybridConnectionsSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2229) — `GET` (action)
    - [`listMetadata`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L425) — `POST` (action)
    - [`listMetadataSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1993) — `POST` (action)
    - [`listNetworkSecurityPerimeterConfigurations`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L800) — `GET` (action)
    - [`listPerfMonCounters`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1053) — `GET` (action)
    - [`listPerfMonCountersSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2507) — `GET` (action)
    - [`listPremierAddOns`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1089) — `GET` (action)
    - [`listPremierAddOnsSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2543) — `GET` (action)
    - [`listPublishingCredentials`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L438) — `POST` (action)
    - [`listPublishingCredentialsSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2006) — `POST` (action)
    - [`listPublishingProfileXmlWithSecrets`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1118) — `POST` (action)
    - [`listPublishingProfileXmlWithSecretsSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2572) — `POST` (action)
    - [`listRecommendedRulesForWebApp`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1496) — `GET` (action)
    - [`listRelayServiceConnections`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L692) — `GET` (action)
    - [`listRelayServiceConnectionsSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2244) — `GET` (action)
    - [`listSiteBackups`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L720) — `POST` (action)
    - [`listSiteBackupsSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2272) — `POST` (action)
    - [`listSitePushSettings`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L469) — `POST` (action)
    - [`listSitePushSettingsSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2045) — `POST` (action)
    - [`listSlotDifferencesFromProduction`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1232) — `POST` (action)
    - [`listSlotDifferencesSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2690) — `POST` (action)
    - [`listSnapshots`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1263) — `GET` (action)
    - [`listSnapshotsFromDRSecondary`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1278) — `GET` (action)
    - [`listSnapshotsFromDRSecondarySlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2736) — `GET` (action)
    - [`listSnapshotsSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2721) — `GET` (action)
    - [`listSyncFunctionTriggers`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L734) — `POST` (action)
    - [`listSyncFunctionTriggersSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2286) — `POST` (action)
    - [`listSyncStatus`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L596) — `POST` (action)
    - [`listSyncStatusSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2144) — `POST` (action)
    - [`listUsages`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1412) — `GET` (action)
    - [`listUsagesSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2870) — `GET` (action)
    - [`listWorkflowsConnections`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1449) — `POST` (action)
    - [`listWorkflowsConnectionsSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2908) — `POST` (action)
    - [`migrateMySql`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L785) — `POST` (action)
    - [`migrateStorage`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L760) — `PUT` (action)
    - [`refreshSiteSilos`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/SiteSilo.tsp#L91) — `POST` (action)
    - [`regenerateAccessKey`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1562) — `POST` (action)
    - [`resetAllFiltersForWebApp`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1542) — `POST` (action)
    - [`resetProductionSlotConfig`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1140) — `POST` (action)
    - [`resetSlotConfigurationSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2594) — `POST` (action)
    - [`restart`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1155) — `POST` (action)
    - [`restartSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2609) — `POST` (action)
    - [`restoreFromBackupBlob`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1184) — `POST` (action)
    - [`restoreFromBackupBlobSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2639) — `POST` (action)
    - [`restoreFromDeletedApp`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1200) — `POST` (action)
    - [`restoreFromDeletedAppSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2656) — `POST` (action)
    - [`restoreSnapshot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1216) — `POST` (action)
    - [`restoreSnapshotSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2673) — `POST` (action)
    - [`start`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1294) — `POST` (action)
    - [`startNetworkTrace`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1309) — `POST` (action)
    - [`startNetworkTraceSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2767) — `POST` (action)
    - [`startSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2752) — `POST` (action)
    - [`startWebSiteNetworkTrace`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L871) — `POST` (action)
    - [`startWebSiteNetworkTraceOperation`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L907) — `POST` (action)
    - [`startWebSiteNetworkTraceOperationSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2364) — `POST` (action)
    - [`startWebSiteNetworkTraceSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2328) — `POST` (action)
    - [`stop`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1353) — `POST` (action)
    - [`stopNetworkTrace`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1368) — `POST` (action)
    - [`stopNetworkTraceSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2825) — `POST` (action)
    - [`stopSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2810) — `POST` (action)
    - [`stopWebSiteNetworkTrace`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L949) — `POST` (action)
    - [`stopWebSiteNetworkTraceSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2406) — `POST` (action)
    - [`swapSlotSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2704) — `POST` (action)
    - [`swapSlotWithProduction`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1246) — `POST` (action)
    - [`syncFunctions`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L609) — `POST` (action)
    - [`syncFunctionsSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2157) — `POST` (action)
    - [`syncFunctionTriggers`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1399) — `POST` (action)
    - [`syncFunctionTriggersSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2857) — `POST` (action)
    - [`syncRepository`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1384) — `POST` (action)
    - [`syncRepositorySlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2842) — `POST` (action)
    - [`update`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L136) — `PATCH` (update)
    - [`updateApplicationSettings`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L248) — `PUT` (action)
    - [`updateApplicationSettingsSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1816) — `PUT` (action)
    - [`updateAuthSettings`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L277) — `PUT` (action)
    - [`updateAuthSettingsSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1845) — `PUT` (action)
    - [`updateAzureStorageAccounts`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L306) — `PUT` (action)
    - [`updateAzureStorageAccountsSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1874) — `PUT` (action)
    - [`updateBackupConfiguration`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L335) — `PUT` (action)
    - [`updateBackupConfigurationSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1903) — `PUT` (action)
    - [`updateConnectionStrings`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L380) — `PUT` (action)
    - [`updateConnectionStringsSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1948) — `PUT` (action)
    - [`updateMachineKey`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L747) — `POST` (action)
    - [`updateMetadata`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L409) — `PUT` (action)
    - [`updateMetadataSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1977) — `PUT` (action)
    - [`updateSitePushSettings`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L453) — `PUT` (action)
    - [`updateSitePushSettingsSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2029) — `PUT` (action)
    - [`validate`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1575) — `POST` (action)

### MAR-07CC8C695BEBDEA2

**Operation:** [`Microsoft.Web.SiteRecommendations.listRecommendedRulesForWebApp`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1506)  
**Location:** [`specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp:1506:3`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1506)  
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

- [`Microsoft.Web/sites`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L14)
  - Scope: resource group scope
  - Resource instance path: `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Web/sites/{name}`
  - Operations:
    - [`analyzeCustomHostname`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L200) — `GET` (action)
    - [`analyzeCustomHostnameSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1766) — `GET` (action)
    - [`applySlotConfigToProduction`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L220) — `POST` (action)
    - [`applySlotConfigurationSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1787) — `POST` (action)
    - [`backup`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L235) — `POST` (action)
    - [`backupSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1802) — `POST` (action)
    - [`createOneDeployOperation`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L553) — `PUT` (action)
    - [`createOrUpdate`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L118) — `PUT` (createOrUpdate)
    - [`createOrUpdateHostSecret`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L622) — `PUT` (action)
    - [`createOrUpdateHostSecretSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2170) — `PUT` (action)
    - [`delete`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L156) — `DELETE` (delete)
    - [`deleteBackupConfiguration`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L351) — `DELETE` (action)
    - [`deleteBackupConfigurationSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1919) — `DELETE` (action)
    - [`deleteHostSecret`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L649) — `DELETE` (action)
    - [`deleteHostSecretSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2201) — `DELETE` (action)
    - [`deployWorkflowArtifacts`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1434) — `POST` (action)
    - [`deployWorkflowArtifactsSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2892) — `POST` (action)
    - [`disableAllForWebApp`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1526) — `POST` (action)
    - [`discoverBackup`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L526) — `POST` (action)
    - [`discoverBackupSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2104) — `POST` (action)
    - [`generateNewSitePublishingPassword`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1036) — `POST` (action)
    - [`generateNewSitePublishingPasswordSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2490) — `POST` (action)
    - [`get`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L107) — `GET` (read)
    - [`getAuthSettings`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L293) — `POST` (action)
    - [`getAuthSettingsSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1861) — `POST` (action)
    - [`getBackupConfiguration`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L367) — `POST` (action)
    - [`getBackupConfigurationSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1935) — `POST` (action)
    - [`getContainerLogsZip`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L504) — `POST` (action)
    - [`getContainerLogsZipSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2081) — `POST` (action)
    - [`getFunctionsAdminToken`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L569) — `GET` (action)
    - [`getFunctionsAdminTokenSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2117) — `GET` (action)
    - [`getNetworkSecurityPerimeterConfiguration`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L817) — `GET` (action)
    - [`getNetworkTraceOperation`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L842) — `GET` (action)
    - [`getNetworkTraceOperationSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2299) — `GET` (action)
    - [`getNetworkTraceOperationSlotV2`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2442) — `GET` (action)
    - [`getNetworkTraceOperationV2`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L986) — `GET` (action)
    - [`getNetworkTraces`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L966) — `GET` (action)
    - [`getNetworkTracesSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2423) — `GET` (action)
    - [`getNetworkTracesSlotV2`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2471) — `GET` (action)
    - [`getNetworkTracesV2`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1015) — `GET` (action)
    - [`getOneDeployStatus`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L539) — `GET` (action)
    - [`getPrivateLinkResources`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1104) — `GET` (action)
    - [`getPrivateLinkResourcesSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2558) — `GET` (action)
    - [`getSitePhpErrorLogFlag`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1075) — `GET` (action)
    - [`getSitePhpErrorLogFlagSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2529) — `GET` (action)
    - [`getWebSiteContainerLogs`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L482) — `POST` (action)
    - [`getWebSiteContainerLogsSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2058) — `POST` (action)
    - [`isCloneable`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L707) — `POST` (action)
    - [`isCloneableSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2259) — `POST` (action)
    - [`list`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L188) — `GET` (list)
    - [`listApplicationSettings`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L264) — `POST` (action)
    - [`listApplicationSettingsSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1832) — `POST` (action)
    - [`listAzureStorageAccounts`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L322) — `POST` (action)
    - [`listAzureStorageAccountsSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1890) — `POST` (action)
    - [`listByResourceGroup`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1748) — `GET` (list)
    - [`listConnectionStrings`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L396) — `POST` (action)
    - [`listConnectionStringsSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1964) — `POST` (action)
    - [`listHistoryForWebApp`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1466) — `GET` (action)
    - [`listHostKeys`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L583) — `POST` (action)
    - [`listHostKeysSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2131) — `POST` (action)
    - [`listHybridConnections`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L677) — `GET` (action)
    - [`listHybridConnectionsSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2229) — `GET` (action)
    - [`listMetadata`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L425) — `POST` (action)
    - [`listMetadataSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1993) — `POST` (action)
    - [`listNetworkSecurityPerimeterConfigurations`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L800) — `GET` (action)
    - [`listPerfMonCounters`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1053) — `GET` (action)
    - [`listPerfMonCountersSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2507) — `GET` (action)
    - [`listPremierAddOns`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1089) — `GET` (action)
    - [`listPremierAddOnsSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2543) — `GET` (action)
    - [`listPublishingCredentials`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L438) — `POST` (action)
    - [`listPublishingCredentialsSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2006) — `POST` (action)
    - [`listPublishingProfileXmlWithSecrets`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1118) — `POST` (action)
    - [`listPublishingProfileXmlWithSecretsSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2572) — `POST` (action)
    - [`listRecommendedRulesForWebApp`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1496) — `GET` (action)
    - [`listRelayServiceConnections`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L692) — `GET` (action)
    - [`listRelayServiceConnectionsSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2244) — `GET` (action)
    - [`listSiteBackups`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L720) — `POST` (action)
    - [`listSiteBackupsSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2272) — `POST` (action)
    - [`listSitePushSettings`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L469) — `POST` (action)
    - [`listSitePushSettingsSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2045) — `POST` (action)
    - [`listSlotDifferencesFromProduction`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1232) — `POST` (action)
    - [`listSlotDifferencesSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2690) — `POST` (action)
    - [`listSnapshots`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1263) — `GET` (action)
    - [`listSnapshotsFromDRSecondary`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1278) — `GET` (action)
    - [`listSnapshotsFromDRSecondarySlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2736) — `GET` (action)
    - [`listSnapshotsSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2721) — `GET` (action)
    - [`listSyncFunctionTriggers`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L734) — `POST` (action)
    - [`listSyncFunctionTriggersSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2286) — `POST` (action)
    - [`listSyncStatus`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L596) — `POST` (action)
    - [`listSyncStatusSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2144) — `POST` (action)
    - [`listUsages`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1412) — `GET` (action)
    - [`listUsagesSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2870) — `GET` (action)
    - [`listWorkflowsConnections`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1449) — `POST` (action)
    - [`listWorkflowsConnectionsSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2908) — `POST` (action)
    - [`migrateMySql`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L785) — `POST` (action)
    - [`migrateStorage`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L760) — `PUT` (action)
    - [`refreshSiteSilos`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/SiteSilo.tsp#L91) — `POST` (action)
    - [`regenerateAccessKey`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1562) — `POST` (action)
    - [`resetAllFiltersForWebApp`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1542) — `POST` (action)
    - [`resetProductionSlotConfig`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1140) — `POST` (action)
    - [`resetSlotConfigurationSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2594) — `POST` (action)
    - [`restart`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1155) — `POST` (action)
    - [`restartSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2609) — `POST` (action)
    - [`restoreFromBackupBlob`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1184) — `POST` (action)
    - [`restoreFromBackupBlobSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2639) — `POST` (action)
    - [`restoreFromDeletedApp`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1200) — `POST` (action)
    - [`restoreFromDeletedAppSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2656) — `POST` (action)
    - [`restoreSnapshot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1216) — `POST` (action)
    - [`restoreSnapshotSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2673) — `POST` (action)
    - [`start`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1294) — `POST` (action)
    - [`startNetworkTrace`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1309) — `POST` (action)
    - [`startNetworkTraceSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2767) — `POST` (action)
    - [`startSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2752) — `POST` (action)
    - [`startWebSiteNetworkTrace`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L871) — `POST` (action)
    - [`startWebSiteNetworkTraceOperation`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L907) — `POST` (action)
    - [`startWebSiteNetworkTraceOperationSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2364) — `POST` (action)
    - [`startWebSiteNetworkTraceSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2328) — `POST` (action)
    - [`stop`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1353) — `POST` (action)
    - [`stopNetworkTrace`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1368) — `POST` (action)
    - [`stopNetworkTraceSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2825) — `POST` (action)
    - [`stopSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2810) — `POST` (action)
    - [`stopWebSiteNetworkTrace`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L949) — `POST` (action)
    - [`stopWebSiteNetworkTraceSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2406) — `POST` (action)
    - [`swapSlotSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2704) — `POST` (action)
    - [`swapSlotWithProduction`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1246) — `POST` (action)
    - [`syncFunctions`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L609) — `POST` (action)
    - [`syncFunctionsSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2157) — `POST` (action)
    - [`syncFunctionTriggers`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1399) — `POST` (action)
    - [`syncFunctionTriggersSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2857) — `POST` (action)
    - [`syncRepository`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1384) — `POST` (action)
    - [`syncRepositorySlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2842) — `POST` (action)
    - [`update`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L136) — `PATCH` (update)
    - [`updateApplicationSettings`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L248) — `PUT` (action)
    - [`updateApplicationSettingsSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1816) — `PUT` (action)
    - [`updateAuthSettings`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L277) — `PUT` (action)
    - [`updateAuthSettingsSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1845) — `PUT` (action)
    - [`updateAzureStorageAccounts`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L306) — `PUT` (action)
    - [`updateAzureStorageAccountsSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1874) — `PUT` (action)
    - [`updateBackupConfiguration`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L335) — `PUT` (action)
    - [`updateBackupConfigurationSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1903) — `PUT` (action)
    - [`updateConnectionStrings`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L380) — `PUT` (action)
    - [`updateConnectionStringsSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1948) — `PUT` (action)
    - [`updateMachineKey`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L747) — `POST` (action)
    - [`updateMetadata`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L409) — `PUT` (action)
    - [`updateMetadataSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1977) — `PUT` (action)
    - [`updateSitePushSettings`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L453) — `PUT` (action)
    - [`updateSitePushSettingsSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2029) — `PUT` (action)
    - [`validate`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1575) — `POST` (action)

### MAR-D73BC07BC70C129D

**Operation:** [`Microsoft.Web.WebApps.getPrivateLinkResourcesSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2565)  
**Location:** [`specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp:2565:3`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2565)  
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

- [`Microsoft.Web/sites`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L14)
  - Scope: resource group scope
  - Resource instance path: `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Web/sites/{name}`
  - Operations:
    - [`analyzeCustomHostname`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L200) — `GET` (action)
    - [`analyzeCustomHostnameSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1766) — `GET` (action)
    - [`applySlotConfigToProduction`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L220) — `POST` (action)
    - [`applySlotConfigurationSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1787) — `POST` (action)
    - [`backup`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L235) — `POST` (action)
    - [`backupSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1802) — `POST` (action)
    - [`createOneDeployOperation`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L553) — `PUT` (action)
    - [`createOrUpdate`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L118) — `PUT` (createOrUpdate)
    - [`createOrUpdateHostSecret`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L622) — `PUT` (action)
    - [`createOrUpdateHostSecretSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2170) — `PUT` (action)
    - [`delete`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L156) — `DELETE` (delete)
    - [`deleteBackupConfiguration`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L351) — `DELETE` (action)
    - [`deleteBackupConfigurationSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1919) — `DELETE` (action)
    - [`deleteHostSecret`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L649) — `DELETE` (action)
    - [`deleteHostSecretSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2201) — `DELETE` (action)
    - [`deployWorkflowArtifacts`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1434) — `POST` (action)
    - [`deployWorkflowArtifactsSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2892) — `POST` (action)
    - [`disableAllForWebApp`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1526) — `POST` (action)
    - [`discoverBackup`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L526) — `POST` (action)
    - [`discoverBackupSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2104) — `POST` (action)
    - [`generateNewSitePublishingPassword`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1036) — `POST` (action)
    - [`generateNewSitePublishingPasswordSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2490) — `POST` (action)
    - [`get`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L107) — `GET` (read)
    - [`getAuthSettings`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L293) — `POST` (action)
    - [`getAuthSettingsSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1861) — `POST` (action)
    - [`getBackupConfiguration`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L367) — `POST` (action)
    - [`getBackupConfigurationSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1935) — `POST` (action)
    - [`getContainerLogsZip`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L504) — `POST` (action)
    - [`getContainerLogsZipSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2081) — `POST` (action)
    - [`getFunctionsAdminToken`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L569) — `GET` (action)
    - [`getFunctionsAdminTokenSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2117) — `GET` (action)
    - [`getNetworkSecurityPerimeterConfiguration`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L817) — `GET` (action)
    - [`getNetworkTraceOperation`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L842) — `GET` (action)
    - [`getNetworkTraceOperationSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2299) — `GET` (action)
    - [`getNetworkTraceOperationSlotV2`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2442) — `GET` (action)
    - [`getNetworkTraceOperationV2`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L986) — `GET` (action)
    - [`getNetworkTraces`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L966) — `GET` (action)
    - [`getNetworkTracesSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2423) — `GET` (action)
    - [`getNetworkTracesSlotV2`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2471) — `GET` (action)
    - [`getNetworkTracesV2`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1015) — `GET` (action)
    - [`getOneDeployStatus`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L539) — `GET` (action)
    - [`getPrivateLinkResources`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1104) — `GET` (action)
    - [`getPrivateLinkResourcesSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2558) — `GET` (action)
    - [`getSitePhpErrorLogFlag`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1075) — `GET` (action)
    - [`getSitePhpErrorLogFlagSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2529) — `GET` (action)
    - [`getWebSiteContainerLogs`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L482) — `POST` (action)
    - [`getWebSiteContainerLogsSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2058) — `POST` (action)
    - [`isCloneable`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L707) — `POST` (action)
    - [`isCloneableSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2259) — `POST` (action)
    - [`list`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L188) — `GET` (list)
    - [`listApplicationSettings`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L264) — `POST` (action)
    - [`listApplicationSettingsSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1832) — `POST` (action)
    - [`listAzureStorageAccounts`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L322) — `POST` (action)
    - [`listAzureStorageAccountsSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1890) — `POST` (action)
    - [`listByResourceGroup`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1748) — `GET` (list)
    - [`listConnectionStrings`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L396) — `POST` (action)
    - [`listConnectionStringsSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1964) — `POST` (action)
    - [`listHistoryForWebApp`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1466) — `GET` (action)
    - [`listHostKeys`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L583) — `POST` (action)
    - [`listHostKeysSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2131) — `POST` (action)
    - [`listHybridConnections`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L677) — `GET` (action)
    - [`listHybridConnectionsSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2229) — `GET` (action)
    - [`listMetadata`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L425) — `POST` (action)
    - [`listMetadataSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1993) — `POST` (action)
    - [`listNetworkSecurityPerimeterConfigurations`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L800) — `GET` (action)
    - [`listPerfMonCounters`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1053) — `GET` (action)
    - [`listPerfMonCountersSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2507) — `GET` (action)
    - [`listPremierAddOns`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1089) — `GET` (action)
    - [`listPremierAddOnsSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2543) — `GET` (action)
    - [`listPublishingCredentials`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L438) — `POST` (action)
    - [`listPublishingCredentialsSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2006) — `POST` (action)
    - [`listPublishingProfileXmlWithSecrets`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1118) — `POST` (action)
    - [`listPublishingProfileXmlWithSecretsSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2572) — `POST` (action)
    - [`listRecommendedRulesForWebApp`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1496) — `GET` (action)
    - [`listRelayServiceConnections`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L692) — `GET` (action)
    - [`listRelayServiceConnectionsSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2244) — `GET` (action)
    - [`listSiteBackups`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L720) — `POST` (action)
    - [`listSiteBackupsSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2272) — `POST` (action)
    - [`listSitePushSettings`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L469) — `POST` (action)
    - [`listSitePushSettingsSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2045) — `POST` (action)
    - [`listSlotDifferencesFromProduction`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1232) — `POST` (action)
    - [`listSlotDifferencesSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2690) — `POST` (action)
    - [`listSnapshots`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1263) — `GET` (action)
    - [`listSnapshotsFromDRSecondary`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1278) — `GET` (action)
    - [`listSnapshotsFromDRSecondarySlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2736) — `GET` (action)
    - [`listSnapshotsSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2721) — `GET` (action)
    - [`listSyncFunctionTriggers`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L734) — `POST` (action)
    - [`listSyncFunctionTriggersSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2286) — `POST` (action)
    - [`listSyncStatus`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L596) — `POST` (action)
    - [`listSyncStatusSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2144) — `POST` (action)
    - [`listUsages`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1412) — `GET` (action)
    - [`listUsagesSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2870) — `GET` (action)
    - [`listWorkflowsConnections`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1449) — `POST` (action)
    - [`listWorkflowsConnectionsSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2908) — `POST` (action)
    - [`migrateMySql`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L785) — `POST` (action)
    - [`migrateStorage`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L760) — `PUT` (action)
    - [`refreshSiteSilos`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/SiteSilo.tsp#L91) — `POST` (action)
    - [`regenerateAccessKey`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1562) — `POST` (action)
    - [`resetAllFiltersForWebApp`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1542) — `POST` (action)
    - [`resetProductionSlotConfig`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1140) — `POST` (action)
    - [`resetSlotConfigurationSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2594) — `POST` (action)
    - [`restart`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1155) — `POST` (action)
    - [`restartSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2609) — `POST` (action)
    - [`restoreFromBackupBlob`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1184) — `POST` (action)
    - [`restoreFromBackupBlobSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2639) — `POST` (action)
    - [`restoreFromDeletedApp`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1200) — `POST` (action)
    - [`restoreFromDeletedAppSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2656) — `POST` (action)
    - [`restoreSnapshot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1216) — `POST` (action)
    - [`restoreSnapshotSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2673) — `POST` (action)
    - [`start`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1294) — `POST` (action)
    - [`startNetworkTrace`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1309) — `POST` (action)
    - [`startNetworkTraceSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2767) — `POST` (action)
    - [`startSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2752) — `POST` (action)
    - [`startWebSiteNetworkTrace`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L871) — `POST` (action)
    - [`startWebSiteNetworkTraceOperation`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L907) — `POST` (action)
    - [`startWebSiteNetworkTraceOperationSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2364) — `POST` (action)
    - [`startWebSiteNetworkTraceSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2328) — `POST` (action)
    - [`stop`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1353) — `POST` (action)
    - [`stopNetworkTrace`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1368) — `POST` (action)
    - [`stopNetworkTraceSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2825) — `POST` (action)
    - [`stopSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2810) — `POST` (action)
    - [`stopWebSiteNetworkTrace`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L949) — `POST` (action)
    - [`stopWebSiteNetworkTraceSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2406) — `POST` (action)
    - [`swapSlotSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2704) — `POST` (action)
    - [`swapSlotWithProduction`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1246) — `POST` (action)
    - [`syncFunctions`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L609) — `POST` (action)
    - [`syncFunctionsSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2157) — `POST` (action)
    - [`syncFunctionTriggers`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1399) — `POST` (action)
    - [`syncFunctionTriggersSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2857) — `POST` (action)
    - [`syncRepository`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1384) — `POST` (action)
    - [`syncRepositorySlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2842) — `POST` (action)
    - [`update`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L136) — `PATCH` (update)
    - [`updateApplicationSettings`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L248) — `PUT` (action)
    - [`updateApplicationSettingsSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1816) — `PUT` (action)
    - [`updateAuthSettings`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L277) — `PUT` (action)
    - [`updateAuthSettingsSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1845) — `PUT` (action)
    - [`updateAzureStorageAccounts`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L306) — `PUT` (action)
    - [`updateAzureStorageAccountsSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1874) — `PUT` (action)
    - [`updateBackupConfiguration`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L335) — `PUT` (action)
    - [`updateBackupConfigurationSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1903) — `PUT` (action)
    - [`updateConnectionStrings`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L380) — `PUT` (action)
    - [`updateConnectionStringsSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1948) — `PUT` (action)
    - [`updateMachineKey`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L747) — `POST` (action)
    - [`updateMetadata`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L409) — `PUT` (action)
    - [`updateMetadataSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1977) — `PUT` (action)
    - [`updateSitePushSettings`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L453) — `PUT` (action)
    - [`updateSitePushSettingsSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2029) — `PUT` (action)
    - [`validate`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1575) — `POST` (action)
- [`Microsoft.Web/sites/slots`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L14)
  - Scope: resource group scope
  - Resource instance path: `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Web/sites/{name}/slots/{slot}`
  - Operations:
    - [`analyzeCustomHostnameSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1766) — `GET` (action)
    - [`applySlotConfigurationSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1787) — `POST` (action)
    - [`backupSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1802) — `POST` (action)
    - [`createOrUpdateHostSecretSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2170) — `PUT` (action)
    - [`createOrUpdateSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1678) — `PUT` (createOrUpdate)
    - [`deleteBackupConfigurationSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1919) — `DELETE` (action)
    - [`deleteHostSecretSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2201) — `DELETE` (action)
    - [`deleteSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1717) — `DELETE` (delete)
    - [`deployWorkflowArtifactsSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2892) — `POST` (action)
    - [`discoverBackupSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2104) — `POST` (action)
    - [`generateNewSitePublishingPasswordSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2490) — `POST` (action)
    - [`getAuthSettingsSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1861) — `POST` (action)
    - [`getBackupConfigurationSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1935) — `POST` (action)
    - [`getContainerLogsZipSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2081) — `POST` (action)
    - [`getFunctionsAdminTokenSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2117) — `GET` (action)
    - [`getNetworkTraceOperationSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2299) — `GET` (action)
    - [`getNetworkTraceOperationSlotV2`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2442) — `GET` (action)
    - [`getNetworkTracesSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2423) — `GET` (action)
    - [`getNetworkTracesSlotV2`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2471) — `GET` (action)
    - [`getPrivateLinkResourcesSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2558) — `GET` (action)
    - [`getSitePhpErrorLogFlagSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2529) — `GET` (action)
    - [`getSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1667) — `GET` (read)
    - [`getWebSiteContainerLogsSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2058) — `POST` (action)
    - [`isCloneableSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2259) — `POST` (action)
    - [`listApplicationSettingsSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1832) — `POST` (action)
    - [`listAzureStorageAccountsSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1890) — `POST` (action)
    - [`listConnectionStringsSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1964) — `POST` (action)
    - [`listHostKeysSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2131) — `POST` (action)
    - [`listHybridConnectionsSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2229) — `GET` (action)
    - [`listMetadataSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1993) — `POST` (action)
    - [`listPerfMonCountersSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2507) — `GET` (action)
    - [`listPremierAddOnsSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2543) — `GET` (action)
    - [`listPublishingCredentialsSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2006) — `POST` (action)
    - [`listPublishingProfileXmlWithSecretsSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2572) — `POST` (action)
    - [`listRelayServiceConnectionsSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2244) — `GET` (action)
    - [`listSiteBackupsSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2272) — `POST` (action)
    - [`listSitePushSettingsSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2045) — `POST` (action)
    - [`listSlotDifferencesSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2690) — `POST` (action)
    - [`listSlots`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1658) — `GET` (list)
    - [`listSnapshotsFromDRSecondarySlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2736) — `GET` (action)
    - [`listSnapshotsSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2721) — `GET` (action)
    - [`listSyncFunctionTriggersSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2286) — `POST` (action)
    - [`listSyncStatusSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2144) — `POST` (action)
    - [`listUsagesSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2870) — `GET` (action)
    - [`listWorkflowsConnectionsSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2908) — `POST` (action)
    - [`resetSlotConfigurationSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2594) — `POST` (action)
    - [`restartSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2609) — `POST` (action)
    - [`restoreFromBackupBlobSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2639) — `POST` (action)
    - [`restoreFromDeletedAppSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2656) — `POST` (action)
    - [`restoreSnapshotSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2673) — `POST` (action)
    - [`startNetworkTraceSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2767) — `POST` (action)
    - [`startSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2752) — `POST` (action)
    - [`startWebSiteNetworkTraceOperationSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2364) — `POST` (action)
    - [`startWebSiteNetworkTraceSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2328) — `POST` (action)
    - [`stopNetworkTraceSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2825) — `POST` (action)
    - [`stopSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2810) — `POST` (action)
    - [`stopWebSiteNetworkTraceSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2406) — `POST` (action)
    - [`swapSlotSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2704) — `POST` (action)
    - [`syncFunctionsSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2157) — `POST` (action)
    - [`syncFunctionTriggersSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2857) — `POST` (action)
    - [`syncRepositorySlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2842) — `POST` (action)
    - [`updateApplicationSettingsSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1816) — `PUT` (action)
    - [`updateAuthSettingsSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1845) — `PUT` (action)
    - [`updateAzureStorageAccountsSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1874) — `PUT` (action)
    - [`updateBackupConfigurationSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1903) — `PUT` (action)
    - [`updateConnectionStringsSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1948) — `PUT` (action)
    - [`updateMetadataSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1977) — `PUT` (action)
    - [`updateSitePushSettingsSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2029) — `PUT` (action)
    - [`updateSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1696) — `PATCH` (update)

### MAR-F6D1F9513E363743

**Operation:** [`Microsoft.Web.WebApps.listSnapshotsSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2729)  
**Location:** [`specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp:2729:3`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2729)  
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

- [`Microsoft.Web/sites`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L14)
  - Scope: resource group scope
  - Resource instance path: `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Web/sites/{name}`
  - Operations:
    - [`analyzeCustomHostname`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L200) — `GET` (action)
    - [`analyzeCustomHostnameSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1766) — `GET` (action)
    - [`applySlotConfigToProduction`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L220) — `POST` (action)
    - [`applySlotConfigurationSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1787) — `POST` (action)
    - [`backup`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L235) — `POST` (action)
    - [`backupSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1802) — `POST` (action)
    - [`createOneDeployOperation`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L553) — `PUT` (action)
    - [`createOrUpdate`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L118) — `PUT` (createOrUpdate)
    - [`createOrUpdateHostSecret`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L622) — `PUT` (action)
    - [`createOrUpdateHostSecretSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2170) — `PUT` (action)
    - [`delete`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L156) — `DELETE` (delete)
    - [`deleteBackupConfiguration`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L351) — `DELETE` (action)
    - [`deleteBackupConfigurationSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1919) — `DELETE` (action)
    - [`deleteHostSecret`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L649) — `DELETE` (action)
    - [`deleteHostSecretSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2201) — `DELETE` (action)
    - [`deployWorkflowArtifacts`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1434) — `POST` (action)
    - [`deployWorkflowArtifactsSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2892) — `POST` (action)
    - [`disableAllForWebApp`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1526) — `POST` (action)
    - [`discoverBackup`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L526) — `POST` (action)
    - [`discoverBackupSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2104) — `POST` (action)
    - [`generateNewSitePublishingPassword`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1036) — `POST` (action)
    - [`generateNewSitePublishingPasswordSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2490) — `POST` (action)
    - [`get`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L107) — `GET` (read)
    - [`getAuthSettings`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L293) — `POST` (action)
    - [`getAuthSettingsSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1861) — `POST` (action)
    - [`getBackupConfiguration`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L367) — `POST` (action)
    - [`getBackupConfigurationSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1935) — `POST` (action)
    - [`getContainerLogsZip`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L504) — `POST` (action)
    - [`getContainerLogsZipSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2081) — `POST` (action)
    - [`getFunctionsAdminToken`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L569) — `GET` (action)
    - [`getFunctionsAdminTokenSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2117) — `GET` (action)
    - [`getNetworkSecurityPerimeterConfiguration`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L817) — `GET` (action)
    - [`getNetworkTraceOperation`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L842) — `GET` (action)
    - [`getNetworkTraceOperationSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2299) — `GET` (action)
    - [`getNetworkTraceOperationSlotV2`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2442) — `GET` (action)
    - [`getNetworkTraceOperationV2`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L986) — `GET` (action)
    - [`getNetworkTraces`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L966) — `GET` (action)
    - [`getNetworkTracesSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2423) — `GET` (action)
    - [`getNetworkTracesSlotV2`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2471) — `GET` (action)
    - [`getNetworkTracesV2`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1015) — `GET` (action)
    - [`getOneDeployStatus`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L539) — `GET` (action)
    - [`getPrivateLinkResources`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1104) — `GET` (action)
    - [`getPrivateLinkResourcesSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2558) — `GET` (action)
    - [`getSitePhpErrorLogFlag`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1075) — `GET` (action)
    - [`getSitePhpErrorLogFlagSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2529) — `GET` (action)
    - [`getWebSiteContainerLogs`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L482) — `POST` (action)
    - [`getWebSiteContainerLogsSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2058) — `POST` (action)
    - [`isCloneable`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L707) — `POST` (action)
    - [`isCloneableSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2259) — `POST` (action)
    - [`list`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L188) — `GET` (list)
    - [`listApplicationSettings`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L264) — `POST` (action)
    - [`listApplicationSettingsSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1832) — `POST` (action)
    - [`listAzureStorageAccounts`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L322) — `POST` (action)
    - [`listAzureStorageAccountsSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1890) — `POST` (action)
    - [`listByResourceGroup`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1748) — `GET` (list)
    - [`listConnectionStrings`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L396) — `POST` (action)
    - [`listConnectionStringsSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1964) — `POST` (action)
    - [`listHistoryForWebApp`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1466) — `GET` (action)
    - [`listHostKeys`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L583) — `POST` (action)
    - [`listHostKeysSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2131) — `POST` (action)
    - [`listHybridConnections`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L677) — `GET` (action)
    - [`listHybridConnectionsSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2229) — `GET` (action)
    - [`listMetadata`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L425) — `POST` (action)
    - [`listMetadataSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1993) — `POST` (action)
    - [`listNetworkSecurityPerimeterConfigurations`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L800) — `GET` (action)
    - [`listPerfMonCounters`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1053) — `GET` (action)
    - [`listPerfMonCountersSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2507) — `GET` (action)
    - [`listPremierAddOns`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1089) — `GET` (action)
    - [`listPremierAddOnsSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2543) — `GET` (action)
    - [`listPublishingCredentials`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L438) — `POST` (action)
    - [`listPublishingCredentialsSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2006) — `POST` (action)
    - [`listPublishingProfileXmlWithSecrets`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1118) — `POST` (action)
    - [`listPublishingProfileXmlWithSecretsSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2572) — `POST` (action)
    - [`listRecommendedRulesForWebApp`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1496) — `GET` (action)
    - [`listRelayServiceConnections`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L692) — `GET` (action)
    - [`listRelayServiceConnectionsSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2244) — `GET` (action)
    - [`listSiteBackups`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L720) — `POST` (action)
    - [`listSiteBackupsSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2272) — `POST` (action)
    - [`listSitePushSettings`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L469) — `POST` (action)
    - [`listSitePushSettingsSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2045) — `POST` (action)
    - [`listSlotDifferencesFromProduction`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1232) — `POST` (action)
    - [`listSlotDifferencesSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2690) — `POST` (action)
    - [`listSnapshots`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1263) — `GET` (action)
    - [`listSnapshotsFromDRSecondary`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1278) — `GET` (action)
    - [`listSnapshotsFromDRSecondarySlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2736) — `GET` (action)
    - [`listSnapshotsSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2721) — `GET` (action)
    - [`listSyncFunctionTriggers`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L734) — `POST` (action)
    - [`listSyncFunctionTriggersSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2286) — `POST` (action)
    - [`listSyncStatus`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L596) — `POST` (action)
    - [`listSyncStatusSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2144) — `POST` (action)
    - [`listUsages`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1412) — `GET` (action)
    - [`listUsagesSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2870) — `GET` (action)
    - [`listWorkflowsConnections`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1449) — `POST` (action)
    - [`listWorkflowsConnectionsSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2908) — `POST` (action)
    - [`migrateMySql`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L785) — `POST` (action)
    - [`migrateStorage`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L760) — `PUT` (action)
    - [`refreshSiteSilos`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/SiteSilo.tsp#L91) — `POST` (action)
    - [`regenerateAccessKey`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1562) — `POST` (action)
    - [`resetAllFiltersForWebApp`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1542) — `POST` (action)
    - [`resetProductionSlotConfig`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1140) — `POST` (action)
    - [`resetSlotConfigurationSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2594) — `POST` (action)
    - [`restart`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1155) — `POST` (action)
    - [`restartSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2609) — `POST` (action)
    - [`restoreFromBackupBlob`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1184) — `POST` (action)
    - [`restoreFromBackupBlobSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2639) — `POST` (action)
    - [`restoreFromDeletedApp`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1200) — `POST` (action)
    - [`restoreFromDeletedAppSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2656) — `POST` (action)
    - [`restoreSnapshot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1216) — `POST` (action)
    - [`restoreSnapshotSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2673) — `POST` (action)
    - [`start`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1294) — `POST` (action)
    - [`startNetworkTrace`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1309) — `POST` (action)
    - [`startNetworkTraceSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2767) — `POST` (action)
    - [`startSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2752) — `POST` (action)
    - [`startWebSiteNetworkTrace`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L871) — `POST` (action)
    - [`startWebSiteNetworkTraceOperation`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L907) — `POST` (action)
    - [`startWebSiteNetworkTraceOperationSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2364) — `POST` (action)
    - [`startWebSiteNetworkTraceSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2328) — `POST` (action)
    - [`stop`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1353) — `POST` (action)
    - [`stopNetworkTrace`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1368) — `POST` (action)
    - [`stopNetworkTraceSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2825) — `POST` (action)
    - [`stopSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2810) — `POST` (action)
    - [`stopWebSiteNetworkTrace`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L949) — `POST` (action)
    - [`stopWebSiteNetworkTraceSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2406) — `POST` (action)
    - [`swapSlotSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2704) — `POST` (action)
    - [`swapSlotWithProduction`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1246) — `POST` (action)
    - [`syncFunctions`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L609) — `POST` (action)
    - [`syncFunctionsSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2157) — `POST` (action)
    - [`syncFunctionTriggers`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1399) — `POST` (action)
    - [`syncFunctionTriggersSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2857) — `POST` (action)
    - [`syncRepository`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1384) — `POST` (action)
    - [`syncRepositorySlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2842) — `POST` (action)
    - [`update`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L136) — `PATCH` (update)
    - [`updateApplicationSettings`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L248) — `PUT` (action)
    - [`updateApplicationSettingsSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1816) — `PUT` (action)
    - [`updateAuthSettings`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L277) — `PUT` (action)
    - [`updateAuthSettingsSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1845) — `PUT` (action)
    - [`updateAzureStorageAccounts`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L306) — `PUT` (action)
    - [`updateAzureStorageAccountsSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1874) — `PUT` (action)
    - [`updateBackupConfiguration`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L335) — `PUT` (action)
    - [`updateBackupConfigurationSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1903) — `PUT` (action)
    - [`updateConnectionStrings`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L380) — `PUT` (action)
    - [`updateConnectionStringsSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1948) — `PUT` (action)
    - [`updateMachineKey`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L747) — `POST` (action)
    - [`updateMetadata`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L409) — `PUT` (action)
    - [`updateMetadataSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1977) — `PUT` (action)
    - [`updateSitePushSettings`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L453) — `PUT` (action)
    - [`updateSitePushSettingsSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2029) — `PUT` (action)
    - [`validate`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1575) — `POST` (action)
- [`Microsoft.Web/sites/slots`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L14)
  - Scope: resource group scope
  - Resource instance path: `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Web/sites/{name}/slots/{slot}`
  - Operations:
    - [`analyzeCustomHostnameSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1766) — `GET` (action)
    - [`applySlotConfigurationSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1787) — `POST` (action)
    - [`backupSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1802) — `POST` (action)
    - [`createOrUpdateHostSecretSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2170) — `PUT` (action)
    - [`createOrUpdateSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1678) — `PUT` (createOrUpdate)
    - [`deleteBackupConfigurationSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1919) — `DELETE` (action)
    - [`deleteHostSecretSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2201) — `DELETE` (action)
    - [`deleteSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1717) — `DELETE` (delete)
    - [`deployWorkflowArtifactsSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2892) — `POST` (action)
    - [`discoverBackupSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2104) — `POST` (action)
    - [`generateNewSitePublishingPasswordSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2490) — `POST` (action)
    - [`getAuthSettingsSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1861) — `POST` (action)
    - [`getBackupConfigurationSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1935) — `POST` (action)
    - [`getContainerLogsZipSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2081) — `POST` (action)
    - [`getFunctionsAdminTokenSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2117) — `GET` (action)
    - [`getNetworkTraceOperationSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2299) — `GET` (action)
    - [`getNetworkTraceOperationSlotV2`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2442) — `GET` (action)
    - [`getNetworkTracesSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2423) — `GET` (action)
    - [`getNetworkTracesSlotV2`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2471) — `GET` (action)
    - [`getPrivateLinkResourcesSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2558) — `GET` (action)
    - [`getSitePhpErrorLogFlagSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2529) — `GET` (action)
    - [`getSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1667) — `GET` (read)
    - [`getWebSiteContainerLogsSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2058) — `POST` (action)
    - [`isCloneableSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2259) — `POST` (action)
    - [`listApplicationSettingsSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1832) — `POST` (action)
    - [`listAzureStorageAccountsSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1890) — `POST` (action)
    - [`listConnectionStringsSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1964) — `POST` (action)
    - [`listHostKeysSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2131) — `POST` (action)
    - [`listHybridConnectionsSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2229) — `GET` (action)
    - [`listMetadataSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1993) — `POST` (action)
    - [`listPerfMonCountersSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2507) — `GET` (action)
    - [`listPremierAddOnsSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2543) — `GET` (action)
    - [`listPublishingCredentialsSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2006) — `POST` (action)
    - [`listPublishingProfileXmlWithSecretsSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2572) — `POST` (action)
    - [`listRelayServiceConnectionsSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2244) — `GET` (action)
    - [`listSiteBackupsSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2272) — `POST` (action)
    - [`listSitePushSettingsSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2045) — `POST` (action)
    - [`listSlotDifferencesSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2690) — `POST` (action)
    - [`listSlots`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1658) — `GET` (list)
    - [`listSnapshotsFromDRSecondarySlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2736) — `GET` (action)
    - [`listSnapshotsSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2721) — `GET` (action)
    - [`listSyncFunctionTriggersSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2286) — `POST` (action)
    - [`listSyncStatusSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2144) — `POST` (action)
    - [`listUsagesSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2870) — `GET` (action)
    - [`listWorkflowsConnectionsSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2908) — `POST` (action)
    - [`resetSlotConfigurationSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2594) — `POST` (action)
    - [`restartSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2609) — `POST` (action)
    - [`restoreFromBackupBlobSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2639) — `POST` (action)
    - [`restoreFromDeletedAppSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2656) — `POST` (action)
    - [`restoreSnapshotSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2673) — `POST` (action)
    - [`startNetworkTraceSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2767) — `POST` (action)
    - [`startSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2752) — `POST` (action)
    - [`startWebSiteNetworkTraceOperationSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2364) — `POST` (action)
    - [`startWebSiteNetworkTraceSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2328) — `POST` (action)
    - [`stopNetworkTraceSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2825) — `POST` (action)
    - [`stopSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2810) — `POST` (action)
    - [`stopWebSiteNetworkTraceSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2406) — `POST` (action)
    - [`swapSlotSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2704) — `POST` (action)
    - [`syncFunctionsSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2157) — `POST` (action)
    - [`syncFunctionTriggersSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2857) — `POST` (action)
    - [`syncRepositorySlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2842) — `POST` (action)
    - [`updateApplicationSettingsSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1816) — `PUT` (action)
    - [`updateAuthSettingsSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1845) — `PUT` (action)
    - [`updateAzureStorageAccountsSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1874) — `PUT` (action)
    - [`updateBackupConfigurationSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1903) — `PUT` (action)
    - [`updateConnectionStringsSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1948) — `PUT` (action)
    - [`updateMetadataSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1977) — `PUT` (action)
    - [`updateSitePushSettingsSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2029) — `PUT` (action)
    - [`updateSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1696) — `PATCH` (update)

### MAR-D11EA5FB07872339

**Operation:** [`Microsoft.Web.WebApps.listSnapshotsFromDRSecondarySlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2745)  
**Location:** [`specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp:2745:3`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2745)  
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

- [`Microsoft.Web/sites`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L14)
  - Scope: resource group scope
  - Resource instance path: `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Web/sites/{name}`
  - Operations:
    - [`analyzeCustomHostname`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L200) — `GET` (action)
    - [`analyzeCustomHostnameSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1766) — `GET` (action)
    - [`applySlotConfigToProduction`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L220) — `POST` (action)
    - [`applySlotConfigurationSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1787) — `POST` (action)
    - [`backup`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L235) — `POST` (action)
    - [`backupSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1802) — `POST` (action)
    - [`createOneDeployOperation`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L553) — `PUT` (action)
    - [`createOrUpdate`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L118) — `PUT` (createOrUpdate)
    - [`createOrUpdateHostSecret`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L622) — `PUT` (action)
    - [`createOrUpdateHostSecretSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2170) — `PUT` (action)
    - [`delete`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L156) — `DELETE` (delete)
    - [`deleteBackupConfiguration`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L351) — `DELETE` (action)
    - [`deleteBackupConfigurationSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1919) — `DELETE` (action)
    - [`deleteHostSecret`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L649) — `DELETE` (action)
    - [`deleteHostSecretSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2201) — `DELETE` (action)
    - [`deployWorkflowArtifacts`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1434) — `POST` (action)
    - [`deployWorkflowArtifactsSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2892) — `POST` (action)
    - [`disableAllForWebApp`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1526) — `POST` (action)
    - [`discoverBackup`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L526) — `POST` (action)
    - [`discoverBackupSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2104) — `POST` (action)
    - [`generateNewSitePublishingPassword`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1036) — `POST` (action)
    - [`generateNewSitePublishingPasswordSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2490) — `POST` (action)
    - [`get`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L107) — `GET` (read)
    - [`getAuthSettings`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L293) — `POST` (action)
    - [`getAuthSettingsSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1861) — `POST` (action)
    - [`getBackupConfiguration`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L367) — `POST` (action)
    - [`getBackupConfigurationSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1935) — `POST` (action)
    - [`getContainerLogsZip`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L504) — `POST` (action)
    - [`getContainerLogsZipSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2081) — `POST` (action)
    - [`getFunctionsAdminToken`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L569) — `GET` (action)
    - [`getFunctionsAdminTokenSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2117) — `GET` (action)
    - [`getNetworkSecurityPerimeterConfiguration`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L817) — `GET` (action)
    - [`getNetworkTraceOperation`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L842) — `GET` (action)
    - [`getNetworkTraceOperationSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2299) — `GET` (action)
    - [`getNetworkTraceOperationSlotV2`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2442) — `GET` (action)
    - [`getNetworkTraceOperationV2`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L986) — `GET` (action)
    - [`getNetworkTraces`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L966) — `GET` (action)
    - [`getNetworkTracesSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2423) — `GET` (action)
    - [`getNetworkTracesSlotV2`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2471) — `GET` (action)
    - [`getNetworkTracesV2`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1015) — `GET` (action)
    - [`getOneDeployStatus`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L539) — `GET` (action)
    - [`getPrivateLinkResources`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1104) — `GET` (action)
    - [`getPrivateLinkResourcesSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2558) — `GET` (action)
    - [`getSitePhpErrorLogFlag`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1075) — `GET` (action)
    - [`getSitePhpErrorLogFlagSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2529) — `GET` (action)
    - [`getWebSiteContainerLogs`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L482) — `POST` (action)
    - [`getWebSiteContainerLogsSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2058) — `POST` (action)
    - [`isCloneable`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L707) — `POST` (action)
    - [`isCloneableSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2259) — `POST` (action)
    - [`list`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L188) — `GET` (list)
    - [`listApplicationSettings`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L264) — `POST` (action)
    - [`listApplicationSettingsSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1832) — `POST` (action)
    - [`listAzureStorageAccounts`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L322) — `POST` (action)
    - [`listAzureStorageAccountsSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1890) — `POST` (action)
    - [`listByResourceGroup`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1748) — `GET` (list)
    - [`listConnectionStrings`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L396) — `POST` (action)
    - [`listConnectionStringsSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1964) — `POST` (action)
    - [`listHistoryForWebApp`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1466) — `GET` (action)
    - [`listHostKeys`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L583) — `POST` (action)
    - [`listHostKeysSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2131) — `POST` (action)
    - [`listHybridConnections`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L677) — `GET` (action)
    - [`listHybridConnectionsSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2229) — `GET` (action)
    - [`listMetadata`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L425) — `POST` (action)
    - [`listMetadataSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1993) — `POST` (action)
    - [`listNetworkSecurityPerimeterConfigurations`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L800) — `GET` (action)
    - [`listPerfMonCounters`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1053) — `GET` (action)
    - [`listPerfMonCountersSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2507) — `GET` (action)
    - [`listPremierAddOns`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1089) — `GET` (action)
    - [`listPremierAddOnsSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2543) — `GET` (action)
    - [`listPublishingCredentials`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L438) — `POST` (action)
    - [`listPublishingCredentialsSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2006) — `POST` (action)
    - [`listPublishingProfileXmlWithSecrets`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1118) — `POST` (action)
    - [`listPublishingProfileXmlWithSecretsSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2572) — `POST` (action)
    - [`listRecommendedRulesForWebApp`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1496) — `GET` (action)
    - [`listRelayServiceConnections`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L692) — `GET` (action)
    - [`listRelayServiceConnectionsSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2244) — `GET` (action)
    - [`listSiteBackups`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L720) — `POST` (action)
    - [`listSiteBackupsSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2272) — `POST` (action)
    - [`listSitePushSettings`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L469) — `POST` (action)
    - [`listSitePushSettingsSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2045) — `POST` (action)
    - [`listSlotDifferencesFromProduction`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1232) — `POST` (action)
    - [`listSlotDifferencesSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2690) — `POST` (action)
    - [`listSnapshots`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1263) — `GET` (action)
    - [`listSnapshotsFromDRSecondary`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1278) — `GET` (action)
    - [`listSnapshotsFromDRSecondarySlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2736) — `GET` (action)
    - [`listSnapshotsSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2721) — `GET` (action)
    - [`listSyncFunctionTriggers`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L734) — `POST` (action)
    - [`listSyncFunctionTriggersSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2286) — `POST` (action)
    - [`listSyncStatus`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L596) — `POST` (action)
    - [`listSyncStatusSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2144) — `POST` (action)
    - [`listUsages`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1412) — `GET` (action)
    - [`listUsagesSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2870) — `GET` (action)
    - [`listWorkflowsConnections`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1449) — `POST` (action)
    - [`listWorkflowsConnectionsSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2908) — `POST` (action)
    - [`migrateMySql`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L785) — `POST` (action)
    - [`migrateStorage`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L760) — `PUT` (action)
    - [`refreshSiteSilos`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/SiteSilo.tsp#L91) — `POST` (action)
    - [`regenerateAccessKey`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1562) — `POST` (action)
    - [`resetAllFiltersForWebApp`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1542) — `POST` (action)
    - [`resetProductionSlotConfig`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1140) — `POST` (action)
    - [`resetSlotConfigurationSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2594) — `POST` (action)
    - [`restart`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1155) — `POST` (action)
    - [`restartSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2609) — `POST` (action)
    - [`restoreFromBackupBlob`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1184) — `POST` (action)
    - [`restoreFromBackupBlobSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2639) — `POST` (action)
    - [`restoreFromDeletedApp`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1200) — `POST` (action)
    - [`restoreFromDeletedAppSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2656) — `POST` (action)
    - [`restoreSnapshot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1216) — `POST` (action)
    - [`restoreSnapshotSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2673) — `POST` (action)
    - [`start`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1294) — `POST` (action)
    - [`startNetworkTrace`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1309) — `POST` (action)
    - [`startNetworkTraceSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2767) — `POST` (action)
    - [`startSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2752) — `POST` (action)
    - [`startWebSiteNetworkTrace`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L871) — `POST` (action)
    - [`startWebSiteNetworkTraceOperation`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L907) — `POST` (action)
    - [`startWebSiteNetworkTraceOperationSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2364) — `POST` (action)
    - [`startWebSiteNetworkTraceSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2328) — `POST` (action)
    - [`stop`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1353) — `POST` (action)
    - [`stopNetworkTrace`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1368) — `POST` (action)
    - [`stopNetworkTraceSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2825) — `POST` (action)
    - [`stopSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2810) — `POST` (action)
    - [`stopWebSiteNetworkTrace`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L949) — `POST` (action)
    - [`stopWebSiteNetworkTraceSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2406) — `POST` (action)
    - [`swapSlotSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2704) — `POST` (action)
    - [`swapSlotWithProduction`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1246) — `POST` (action)
    - [`syncFunctions`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L609) — `POST` (action)
    - [`syncFunctionsSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2157) — `POST` (action)
    - [`syncFunctionTriggers`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1399) — `POST` (action)
    - [`syncFunctionTriggersSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2857) — `POST` (action)
    - [`syncRepository`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1384) — `POST` (action)
    - [`syncRepositorySlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2842) — `POST` (action)
    - [`update`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L136) — `PATCH` (update)
    - [`updateApplicationSettings`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L248) — `PUT` (action)
    - [`updateApplicationSettingsSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1816) — `PUT` (action)
    - [`updateAuthSettings`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L277) — `PUT` (action)
    - [`updateAuthSettingsSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1845) — `PUT` (action)
    - [`updateAzureStorageAccounts`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L306) — `PUT` (action)
    - [`updateAzureStorageAccountsSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1874) — `PUT` (action)
    - [`updateBackupConfiguration`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L335) — `PUT` (action)
    - [`updateBackupConfigurationSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1903) — `PUT` (action)
    - [`updateConnectionStrings`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L380) — `PUT` (action)
    - [`updateConnectionStringsSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1948) — `PUT` (action)
    - [`updateMachineKey`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L747) — `POST` (action)
    - [`updateMetadata`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L409) — `PUT` (action)
    - [`updateMetadataSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1977) — `PUT` (action)
    - [`updateSitePushSettings`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L453) — `PUT` (action)
    - [`updateSitePushSettingsSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2029) — `PUT` (action)
    - [`validate`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1575) — `POST` (action)
- [`Microsoft.Web/sites/slots`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L14)
  - Scope: resource group scope
  - Resource instance path: `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Web/sites/{name}/slots/{slot}`
  - Operations:
    - [`analyzeCustomHostnameSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1766) — `GET` (action)
    - [`applySlotConfigurationSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1787) — `POST` (action)
    - [`backupSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1802) — `POST` (action)
    - [`createOrUpdateHostSecretSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2170) — `PUT` (action)
    - [`createOrUpdateSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1678) — `PUT` (createOrUpdate)
    - [`deleteBackupConfigurationSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1919) — `DELETE` (action)
    - [`deleteHostSecretSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2201) — `DELETE` (action)
    - [`deleteSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1717) — `DELETE` (delete)
    - [`deployWorkflowArtifactsSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2892) — `POST` (action)
    - [`discoverBackupSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2104) — `POST` (action)
    - [`generateNewSitePublishingPasswordSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2490) — `POST` (action)
    - [`getAuthSettingsSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1861) — `POST` (action)
    - [`getBackupConfigurationSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1935) — `POST` (action)
    - [`getContainerLogsZipSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2081) — `POST` (action)
    - [`getFunctionsAdminTokenSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2117) — `GET` (action)
    - [`getNetworkTraceOperationSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2299) — `GET` (action)
    - [`getNetworkTraceOperationSlotV2`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2442) — `GET` (action)
    - [`getNetworkTracesSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2423) — `GET` (action)
    - [`getNetworkTracesSlotV2`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2471) — `GET` (action)
    - [`getPrivateLinkResourcesSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2558) — `GET` (action)
    - [`getSitePhpErrorLogFlagSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2529) — `GET` (action)
    - [`getSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1667) — `GET` (read)
    - [`getWebSiteContainerLogsSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2058) — `POST` (action)
    - [`isCloneableSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2259) — `POST` (action)
    - [`listApplicationSettingsSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1832) — `POST` (action)
    - [`listAzureStorageAccountsSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1890) — `POST` (action)
    - [`listConnectionStringsSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1964) — `POST` (action)
    - [`listHostKeysSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2131) — `POST` (action)
    - [`listHybridConnectionsSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2229) — `GET` (action)
    - [`listMetadataSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1993) — `POST` (action)
    - [`listPerfMonCountersSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2507) — `GET` (action)
    - [`listPremierAddOnsSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2543) — `GET` (action)
    - [`listPublishingCredentialsSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2006) — `POST` (action)
    - [`listPublishingProfileXmlWithSecretsSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2572) — `POST` (action)
    - [`listRelayServiceConnectionsSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2244) — `GET` (action)
    - [`listSiteBackupsSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2272) — `POST` (action)
    - [`listSitePushSettingsSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2045) — `POST` (action)
    - [`listSlotDifferencesSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2690) — `POST` (action)
    - [`listSlots`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1658) — `GET` (list)
    - [`listSnapshotsFromDRSecondarySlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2736) — `GET` (action)
    - [`listSnapshotsSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2721) — `GET` (action)
    - [`listSyncFunctionTriggersSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2286) — `POST` (action)
    - [`listSyncStatusSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2144) — `POST` (action)
    - [`listUsagesSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2870) — `GET` (action)
    - [`listWorkflowsConnectionsSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2908) — `POST` (action)
    - [`resetSlotConfigurationSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2594) — `POST` (action)
    - [`restartSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2609) — `POST` (action)
    - [`restoreFromBackupBlobSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2639) — `POST` (action)
    - [`restoreFromDeletedAppSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2656) — `POST` (action)
    - [`restoreSnapshotSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2673) — `POST` (action)
    - [`startNetworkTraceSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2767) — `POST` (action)
    - [`startSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2752) — `POST` (action)
    - [`startWebSiteNetworkTraceOperationSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2364) — `POST` (action)
    - [`startWebSiteNetworkTraceSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2328) — `POST` (action)
    - [`stopNetworkTraceSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2825) — `POST` (action)
    - [`stopSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2810) — `POST` (action)
    - [`stopWebSiteNetworkTraceSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2406) — `POST` (action)
    - [`swapSlotSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2704) — `POST` (action)
    - [`syncFunctionsSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2157) — `POST` (action)
    - [`syncFunctionTriggersSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2857) — `POST` (action)
    - [`syncRepositorySlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2842) — `POST` (action)
    - [`updateApplicationSettingsSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1816) — `PUT` (action)
    - [`updateAuthSettingsSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1845) — `PUT` (action)
    - [`updateAzureStorageAccountsSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1874) — `PUT` (action)
    - [`updateBackupConfigurationSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1903) — `PUT` (action)
    - [`updateConnectionStringsSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1948) — `PUT` (action)
    - [`updateMetadataSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1977) — `PUT` (action)
    - [`updateSitePushSettingsSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L2029) — `PUT` (action)
    - [`updateSlot`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/Site.tsp#L1696) — `PATCH` (update)

### MAR-8108F7EC4F387F0C

**Operation:** [`Microsoft.Web.StaticSiteARMResources.deleteStaticSiteUser`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/StaticSiteARMResource.tsp#L185)  
**Location:** [`specification/web/resource-manager/Microsoft.Web/AppService/StaticSiteARMResource.tsp:185:3`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/StaticSiteARMResource.tsp#L185)  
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

- [`Microsoft.Web/staticSites`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/StaticSiteARMResource.tsp#L13)
  - Scope: resource group scope
  - Resource instance path: `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Web/staticSites/{name}`
  - Operations:
    - [`createOrUpdateStaticSite`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/StaticSiteARMResource.tsp#L77) — `PUT` (createOrUpdate)
    - [`createOrUpdateStaticSiteAppSettings`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/StaticSiteARMResource.tsp#L228) — `PUT` (action)
    - [`createOrUpdateStaticSiteFunctionAppSettings`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/StaticSiteARMResource.tsp#L245) — `PUT` (action)
    - [`createUserRolesInvitationLink`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/StaticSiteARMResource.tsp#L262) — `POST` (action)
    - [`createZipDeploymentForStaticSite`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/StaticSiteARMResource.tsp#L410) — `POST` (action)
    - [`deleteStaticSite`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/StaticSiteARMResource.tsp#L118) — `DELETE` (delete)
    - [`deleteStaticSiteUser`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/StaticSiteARMResource.tsp#L177) — `DELETE` (action)
    - [`detachStaticSite`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/StaticSiteARMResource.tsp#L275) — `POST` (action)
    - [`getDatabaseConnectionsWithDetails`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/StaticSiteARMResource.tsp#L396) — `POST` (action)
    - [`getPrivateLinkResources`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/StaticSiteARMResource.tsp#L365) — `GET` (action)
    - [`getStaticSite`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/StaticSiteARMResource.tsp#L66) — `GET` (read)
    - [`getStaticSitesByResourceGroup`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/StaticSiteARMResource.tsp#L131) — `GET` (list)
    - [`list`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/StaticSiteARMResource.tsp#L143) — `GET` (list)
    - [`listStaticSiteAppSettings`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/StaticSiteARMResource.tsp#L309) — `POST` (action)
    - [`listStaticSiteConfiguredRoles`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/StaticSiteARMResource.tsp#L323) — `POST` (action)
    - [`listStaticSiteFunctionAppSettings`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/StaticSiteARMResource.tsp#L337) — `POST` (action)
    - [`listStaticSiteFunctions`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/StaticSiteARMResource.tsp#L293) — `GET` (action)
    - [`listStaticSiteSecrets`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/StaticSiteARMResource.tsp#L351) — `POST` (action)
    - [`listStaticSiteUsers`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/StaticSiteARMResource.tsp#L154) — `POST` (action)
    - [`resetStaticSiteApiKey`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/StaticSiteARMResource.tsp#L379) — `POST` (action)
    - [`updateStaticSite`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/StaticSiteARMResource.tsp#L96) — `PATCH` (update)
    - [`updateStaticSiteUser`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/StaticSiteARMResource.tsp#L203) — `PATCH` (action)

### MAR-00C5CDC0EB1847F1

**Operation:** [`Microsoft.Web.StaticSiteARMResources.updateStaticSiteUser`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/StaticSiteARMResource.tsp#L212)  
**Location:** [`specification/web/resource-manager/Microsoft.Web/AppService/StaticSiteARMResource.tsp:212:3`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/StaticSiteARMResource.tsp#L212)  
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

- [`Microsoft.Web/staticSites`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/StaticSiteARMResource.tsp#L13)
  - Scope: resource group scope
  - Resource instance path: `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Web/staticSites/{name}`
  - Operations:
    - [`createOrUpdateStaticSite`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/StaticSiteARMResource.tsp#L77) — `PUT` (createOrUpdate)
    - [`createOrUpdateStaticSiteAppSettings`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/StaticSiteARMResource.tsp#L228) — `PUT` (action)
    - [`createOrUpdateStaticSiteFunctionAppSettings`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/StaticSiteARMResource.tsp#L245) — `PUT` (action)
    - [`createUserRolesInvitationLink`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/StaticSiteARMResource.tsp#L262) — `POST` (action)
    - [`createZipDeploymentForStaticSite`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/StaticSiteARMResource.tsp#L410) — `POST` (action)
    - [`deleteStaticSite`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/StaticSiteARMResource.tsp#L118) — `DELETE` (delete)
    - [`deleteStaticSiteUser`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/StaticSiteARMResource.tsp#L177) — `DELETE` (action)
    - [`detachStaticSite`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/StaticSiteARMResource.tsp#L275) — `POST` (action)
    - [`getDatabaseConnectionsWithDetails`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/StaticSiteARMResource.tsp#L396) — `POST` (action)
    - [`getPrivateLinkResources`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/StaticSiteARMResource.tsp#L365) — `GET` (action)
    - [`getStaticSite`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/StaticSiteARMResource.tsp#L66) — `GET` (read)
    - [`getStaticSitesByResourceGroup`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/StaticSiteARMResource.tsp#L131) — `GET` (list)
    - [`list`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/StaticSiteARMResource.tsp#L143) — `GET` (list)
    - [`listStaticSiteAppSettings`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/StaticSiteARMResource.tsp#L309) — `POST` (action)
    - [`listStaticSiteConfiguredRoles`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/StaticSiteARMResource.tsp#L323) — `POST` (action)
    - [`listStaticSiteFunctionAppSettings`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/StaticSiteARMResource.tsp#L337) — `POST` (action)
    - [`listStaticSiteFunctions`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/StaticSiteARMResource.tsp#L293) — `GET` (action)
    - [`listStaticSiteSecrets`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/StaticSiteARMResource.tsp#L351) — `POST` (action)
    - [`listStaticSiteUsers`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/StaticSiteARMResource.tsp#L154) — `POST` (action)
    - [`resetStaticSiteApiKey`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/StaticSiteARMResource.tsp#L379) — `POST` (action)
    - [`updateStaticSite`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/StaticSiteARMResource.tsp#L96) — `PATCH` (update)
    - [`updateStaticSiteUser`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/StaticSiteARMResource.tsp#L203) — `PATCH` (action)

### MAR-3F50FBC6056EBDA2

**Operation:** [`Microsoft.Web.StaticSiteARMResources.listStaticSiteFunctions`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/StaticSiteARMResource.tsp#L302)  
**Location:** [`specification/web/resource-manager/Microsoft.Web/AppService/StaticSiteARMResource.tsp:302:3`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/StaticSiteARMResource.tsp#L302)  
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

- [`Microsoft.Web/staticSites`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/StaticSiteARMResource.tsp#L13)
  - Scope: resource group scope
  - Resource instance path: `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Web/staticSites/{name}`
  - Operations:
    - [`createOrUpdateStaticSite`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/StaticSiteARMResource.tsp#L77) — `PUT` (createOrUpdate)
    - [`createOrUpdateStaticSiteAppSettings`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/StaticSiteARMResource.tsp#L228) — `PUT` (action)
    - [`createOrUpdateStaticSiteFunctionAppSettings`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/StaticSiteARMResource.tsp#L245) — `PUT` (action)
    - [`createUserRolesInvitationLink`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/StaticSiteARMResource.tsp#L262) — `POST` (action)
    - [`createZipDeploymentForStaticSite`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/StaticSiteARMResource.tsp#L410) — `POST` (action)
    - [`deleteStaticSite`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/StaticSiteARMResource.tsp#L118) — `DELETE` (delete)
    - [`deleteStaticSiteUser`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/StaticSiteARMResource.tsp#L177) — `DELETE` (action)
    - [`detachStaticSite`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/StaticSiteARMResource.tsp#L275) — `POST` (action)
    - [`getDatabaseConnectionsWithDetails`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/StaticSiteARMResource.tsp#L396) — `POST` (action)
    - [`getPrivateLinkResources`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/StaticSiteARMResource.tsp#L365) — `GET` (action)
    - [`getStaticSite`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/StaticSiteARMResource.tsp#L66) — `GET` (read)
    - [`getStaticSitesByResourceGroup`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/StaticSiteARMResource.tsp#L131) — `GET` (list)
    - [`list`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/StaticSiteARMResource.tsp#L143) — `GET` (list)
    - [`listStaticSiteAppSettings`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/StaticSiteARMResource.tsp#L309) — `POST` (action)
    - [`listStaticSiteConfiguredRoles`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/StaticSiteARMResource.tsp#L323) — `POST` (action)
    - [`listStaticSiteFunctionAppSettings`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/StaticSiteARMResource.tsp#L337) — `POST` (action)
    - [`listStaticSiteFunctions`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/StaticSiteARMResource.tsp#L293) — `GET` (action)
    - [`listStaticSiteSecrets`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/StaticSiteARMResource.tsp#L351) — `POST` (action)
    - [`listStaticSiteUsers`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/StaticSiteARMResource.tsp#L154) — `POST` (action)
    - [`resetStaticSiteApiKey`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/StaticSiteARMResource.tsp#L379) — `POST` (action)
    - [`updateStaticSite`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/StaticSiteARMResource.tsp#L96) — `PATCH` (update)
    - [`updateStaticSiteUser`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/StaticSiteARMResource.tsp#L203) — `PATCH` (action)

### MAR-01EBA98A9F37097B

**Operation:** [`Microsoft.Web.StaticSiteARMResources.getPrivateLinkResources`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/StaticSiteARMResource.tsp#L372)  
**Location:** [`specification/web/resource-manager/Microsoft.Web/AppService/StaticSiteARMResource.tsp:372:3`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/StaticSiteARMResource.tsp#L372)  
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

- [`Microsoft.Web/staticSites`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/StaticSiteARMResource.tsp#L13)
  - Scope: resource group scope
  - Resource instance path: `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Web/staticSites/{name}`
  - Operations:
    - [`createOrUpdateStaticSite`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/StaticSiteARMResource.tsp#L77) — `PUT` (createOrUpdate)
    - [`createOrUpdateStaticSiteAppSettings`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/StaticSiteARMResource.tsp#L228) — `PUT` (action)
    - [`createOrUpdateStaticSiteFunctionAppSettings`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/StaticSiteARMResource.tsp#L245) — `PUT` (action)
    - [`createUserRolesInvitationLink`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/StaticSiteARMResource.tsp#L262) — `POST` (action)
    - [`createZipDeploymentForStaticSite`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/StaticSiteARMResource.tsp#L410) — `POST` (action)
    - [`deleteStaticSite`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/StaticSiteARMResource.tsp#L118) — `DELETE` (delete)
    - [`deleteStaticSiteUser`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/StaticSiteARMResource.tsp#L177) — `DELETE` (action)
    - [`detachStaticSite`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/StaticSiteARMResource.tsp#L275) — `POST` (action)
    - [`getDatabaseConnectionsWithDetails`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/StaticSiteARMResource.tsp#L396) — `POST` (action)
    - [`getPrivateLinkResources`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/StaticSiteARMResource.tsp#L365) — `GET` (action)
    - [`getStaticSite`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/StaticSiteARMResource.tsp#L66) — `GET` (read)
    - [`getStaticSitesByResourceGroup`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/StaticSiteARMResource.tsp#L131) — `GET` (list)
    - [`list`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/StaticSiteARMResource.tsp#L143) — `GET` (list)
    - [`listStaticSiteAppSettings`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/StaticSiteARMResource.tsp#L309) — `POST` (action)
    - [`listStaticSiteConfiguredRoles`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/StaticSiteARMResource.tsp#L323) — `POST` (action)
    - [`listStaticSiteFunctionAppSettings`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/StaticSiteARMResource.tsp#L337) — `POST` (action)
    - [`listStaticSiteFunctions`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/StaticSiteARMResource.tsp#L293) — `GET` (action)
    - [`listStaticSiteSecrets`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/StaticSiteARMResource.tsp#L351) — `POST` (action)
    - [`listStaticSiteUsers`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/StaticSiteARMResource.tsp#L154) — `POST` (action)
    - [`resetStaticSiteApiKey`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/StaticSiteARMResource.tsp#L379) — `POST` (action)
    - [`updateStaticSite`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/StaticSiteARMResource.tsp#L96) — `PATCH` (update)
    - [`updateStaticSiteUser`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/StaticSiteARMResource.tsp#L203) — `PATCH` (action)

### MAR-FD4ABE7F45E47BA0

**Operation:** [`Microsoft.Web.StaticSiteBuildARMResources.listStaticSiteBuildFunctions`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/StaticSiteBuildARMResource.tsp#L121)  
**Location:** [`specification/web/resource-manager/Microsoft.Web/AppService/StaticSiteBuildARMResource.tsp:121:3`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/StaticSiteBuildARMResource.tsp#L121)  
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

- [`Microsoft.Web/staticSites/builds`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/StaticSiteBuildARMResource.tsp#L14)
  - Scope: resource group scope
  - Resource instance path: `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Web/staticSites/{name}/builds/{environmentName}`
  - Operations:
    - [`createOrUpdateStaticSiteBuildAppSettings`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/StaticSiteBuildARMResource.tsp#L78) — `PUT` (action)
    - [`createOrUpdateStaticSiteBuildFunctionAppSettings`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/StaticSiteBuildARMResource.tsp#L95) — `PUT` (action)
    - [`createZipDeploymentForStaticSiteBuild`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/StaticSiteBuildARMResource.tsp#L170) — `POST` (action)
    - [`deleteStaticSiteBuild`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/StaticSiteBuildARMResource.tsp#L50) — `DELETE` (delete)
    - [`getBuildDatabaseConnectionsWithDetails`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/StaticSiteBuildARMResource.tsp#L156) — `POST` (action)
    - [`getStaticSiteBuild`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/StaticSiteBuildARMResource.tsp#L39) — `GET` (read)
    - [`getStaticSiteBuilds`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/StaticSiteBuildARMResource.tsp#L66) — `GET` (list)
    - [`listStaticSiteBuildAppSettings`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/StaticSiteBuildARMResource.tsp#L128) — `POST` (action)
    - [`listStaticSiteBuildFunctionAppSettings`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/StaticSiteBuildARMResource.tsp#L142) — `POST` (action)
    - [`listStaticSiteBuildFunctions`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/StaticSiteBuildARMResource.tsp#L112) — `GET` (action)

### MAR-17F65D23871C1924

**Operation:** [`Microsoft.Web.StaticSitesAsyncOperations.getOperationStatus`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/StaticSitesAsyncOperations.tsp#L27)  
**Location:** [`specification/web/resource-manager/Microsoft.Web/AppService/StaticSitesAsyncOperations.tsp:27:3`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/StaticSitesAsyncOperations.tsp#L27)  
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

### MAR-56DEC3F5CE59DEA9

**Operation:** [`Microsoft.Web.StaticSitesAsyncOperations.getOperationResult`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/StaticSitesAsyncOperations.tsp#L48)  
**Location:** [`specification/web/resource-manager/Microsoft.Web/AppService/StaticSitesAsyncOperations.tsp:48:3`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/StaticSitesAsyncOperations.tsp#L48)  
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

### MAR-149615B9BDC23C8E

**Operation:** [`Microsoft.Web.AppServiceEnvironments.listWorkerPoolInstanceMetricDefinitions`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/WorkerPoolResource.tsp#L334)  
**Location:** [`specification/web/resource-manager/Microsoft.Web/AppService/WorkerPoolResource.tsp:334:3`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/WorkerPoolResource.tsp#L334)  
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

- [`Microsoft.Web/hostingEnvironments/workerPools`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/WorkerPoolResource.tsp#L14)
  - Scope: resource group scope
  - Resource instance path: `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Web/hostingEnvironments/{name}/workerPools/{workerPoolName}`
  - Operations:
    - [`createOrUpdateWorkerPool`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/WorkerPoolResource.tsp#L274) — `PUT` (createOrUpdate)
    - [`getWorkerPool`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/WorkerPoolResource.tsp#L264) — `GET` (read)
    - [`listWebWorkerMetricDefinitions`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/WorkerPoolResource.tsp#L348) — `GET` (action)
    - [`listWebWorkerUsages`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/WorkerPoolResource.tsp#L378) — `GET` (action)
    - [`listWorkerPoolInstanceMetricDefinitions`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/WorkerPoolResource.tsp#L325) — `GET` (action)
    - [`listWorkerPools`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/WorkerPoolResource.tsp#L313) — `GET` (list)
    - [`listWorkerPoolSkus`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/WorkerPoolResource.tsp#L363) — `GET` (action)
    - [`updateWorkerPool`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/WorkerPoolResource.tsp#L292) — `PATCH` (update)

### MAR-164A66C0BC0F1D4A

**Operation:** [`Microsoft.Web.AppServiceEnvironments.listWebWorkerMetricDefinitions`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/WorkerPoolResource.tsp#L356)  
**Location:** [`specification/web/resource-manager/Microsoft.Web/AppService/WorkerPoolResource.tsp:356:3`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/WorkerPoolResource.tsp#L356)  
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

- [`Microsoft.Web/hostingEnvironments/workerPools`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/WorkerPoolResource.tsp#L14)
  - Scope: resource group scope
  - Resource instance path: `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Web/hostingEnvironments/{name}/workerPools/{workerPoolName}`
  - Operations:
    - [`createOrUpdateWorkerPool`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/WorkerPoolResource.tsp#L274) — `PUT` (createOrUpdate)
    - [`getWorkerPool`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/WorkerPoolResource.tsp#L264) — `GET` (read)
    - [`listWebWorkerMetricDefinitions`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/WorkerPoolResource.tsp#L348) — `GET` (action)
    - [`listWebWorkerUsages`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/WorkerPoolResource.tsp#L378) — `GET` (action)
    - [`listWorkerPoolInstanceMetricDefinitions`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/WorkerPoolResource.tsp#L325) — `GET` (action)
    - [`listWorkerPools`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/WorkerPoolResource.tsp#L313) — `GET` (list)
    - [`listWorkerPoolSkus`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/WorkerPoolResource.tsp#L363) — `GET` (action)
    - [`updateWorkerPool`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/WorkerPoolResource.tsp#L292) — `PATCH` (update)

### MAR-9C69AAAE25A43FEC

**Operation:** [`Microsoft.Web.AppServiceEnvironments.listWebWorkerUsages`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/WorkerPoolResource.tsp#L386)  
**Location:** [`specification/web/resource-manager/Microsoft.Web/AppService/WorkerPoolResource.tsp:386:3`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/WorkerPoolResource.tsp#L386)  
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

- [`Microsoft.Web/hostingEnvironments/workerPools`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/WorkerPoolResource.tsp#L14)
  - Scope: resource group scope
  - Resource instance path: `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Web/hostingEnvironments/{name}/workerPools/{workerPoolName}`
  - Operations:
    - [`createOrUpdateWorkerPool`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/WorkerPoolResource.tsp#L274) — `PUT` (createOrUpdate)
    - [`getWorkerPool`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/WorkerPoolResource.tsp#L264) — `GET` (read)
    - [`listWebWorkerMetricDefinitions`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/WorkerPoolResource.tsp#L348) — `GET` (action)
    - [`listWebWorkerUsages`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/WorkerPoolResource.tsp#L378) — `GET` (action)
    - [`listWorkerPoolInstanceMetricDefinitions`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/WorkerPoolResource.tsp#L325) — `GET` (action)
    - [`listWorkerPools`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/WorkerPoolResource.tsp#L313) — `GET` (list)
    - [`listWorkerPoolSkus`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/WorkerPoolResource.tsp#L363) — `GET` (action)
    - [`updateWorkerPool`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/web/resource-manager/Microsoft.Web/AppService/WorkerPoolResource.tsp#L292) — `PATCH` (update)
