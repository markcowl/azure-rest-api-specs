# model-as-resource details

- Spec: `specification/search/resource-manager/Microsoft.Search/Search`
- Source commit: `27731940fbefb9f976cc56b92e67d51983c471d6`
- Status: `succeeded-findings`
- Rule: `@azure-tools/typespec-azure-resource-manager/model-as-resource`
- Operation correlation: `semantic-operation-identity`
- [Aggregate report](../../../../../../documentation/typespec-arm-resource-data/Report_20261214_model-as-resource/README.md)
- [Machine-readable diagnostics](diagnostics.json)

## Findings

### MAR-4A53C4EA2E8D48E6

**Operation:** [`Microsoft.Search.UsagesOperationGroup.listBySubscription`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/search/resource-manager/Microsoft.Search/Search/routes.tsp#L58)  
**Location:** [`specification/search/resource-manager/Microsoft.Search/Search/routes.tsp:58:3`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/search/resource-manager/Microsoft.Search/Search/routes.tsp#L58)  
**HTTP:** `GET /subscriptions/{subscriptionId}/providers/Microsoft.Search/locations/{location}/usages`  
**Diagnostic (warning, model-as-resource):** This GET operation looks like a resource operation. Use @armResourceList or the corresponding standard ARM resource operation template instead of an action or unregistered operation.  
**Correlation:** `unmatched` - No resolved resource operation has the same semantic Operation target; route or name similarity was not used.  
**Recommendation (correct-resource-operation-decorator):** Review whether this operation is intended to be a resource lifecycle or list operation. If so, use `@armResourceList` with the exact appropriate registered resource model, or use a matching standard ARM resource operation template. If it is genuinely an action, preserve its current route and HTTP verb and review whether the inferred resource shape is intentional; changing the verb is not an automatic fix. The suggested remediation has not been validated.

**Evidence:**

- The semantic operation resolves to `GET /subscriptions/{subscriptionId}/providers/Microsoft.Search/locations/{location}/usages`.
- The rule classified this operation as resource-shaped using decorators and parameter metadata. This is not proof of intended scope; classification requires review.
- The diagnostic reports HTTP verb `GET`.
- The rule recommends `@armResourceList` from the matched route and response shape.
- No resource association was established from the same semantic operation; absence from the resolved inventory is not proof of provider scope.

**Correlated resource records and operations:**

- No resolved resource records matched.

### MAR-E9DD4470E6119788

**Operation:** [`Microsoft.Search.SearchServices.queryKeysDelete`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/search/resource-manager/Microsoft.Search/Search/SearchService.tsp#L372)  
**Location:** [`specification/search/resource-manager/Microsoft.Search/Search/SearchService.tsp:372:3`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/search/resource-manager/Microsoft.Search/Search/SearchService.tsp#L372)  
**HTTP:** `DELETE /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Search/searchServices/{searchServiceName}/deleteQueryKey/{key}`  
**Diagnostic (warning, model-as-resource):** This DELETE operation looks like a resource operation. Use @armResourceDelete or the corresponding standard ARM resource operation template instead of an action or unregistered operation.  
**Correlation:** `matched`  
**Recommendation (correct-resource-operation-decorator):** Review whether this operation is intended to be a resource lifecycle or list operation. If so, use `@armResourceDelete` with the exact appropriate registered resource model, or use a matching standard ARM resource operation template. If it is genuinely an action, preserve its current route and HTTP verb and review whether the inferred resource shape is intentional; changing the verb is not an automatic fix. The suggested remediation has not been validated.

**Evidence:**

- The semantic operation resolves to `DELETE /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Search/searchServices/{searchServiceName}/deleteQueryKey/{key}`.
- The rule classified this operation as resource-shaped using decorators and parameter metadata. This is not proof of intended scope; classification requires review.
- The diagnostic reports HTTP verb `DELETE`.
- The rule recommends `@armResourceDelete` from the matched route and response shape.
- 1 resolved resource record(s) contain the exact semantic operation.

**Correlated resource records and operations:**

- [`Microsoft.Search/searchServices`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/search/resource-manager/Microsoft.Search/Search/SearchService.tsp#L13)
  - Scope: resource group scope
  - Resource instance path: `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Search/searchServices/{searchServiceName}`
  - Operations:
    - [`adminKeysGet`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/search/resource-manager/Microsoft.Search/Search/SearchService.tsp#L264) — `POST` (action)
    - [`createOrUpdate`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/search/resource-manager/Microsoft.Search/Search/SearchService.tsp#L151) — `PUT` (createOrUpdate)
    - [`delete`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/search/resource-manager/Microsoft.Search/Search/SearchService.tsp#L197) — `DELETE` (delete)
    - [`get`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/search/resource-manager/Microsoft.Search/Search/SearchService.tsp#L130) — `GET` (read)
    - [`listByResourceGroup`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/search/resource-manager/Microsoft.Search/Search/SearchService.tsp#L220) — `GET` (list)
    - [`listBySearchService`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/search/resource-manager/Microsoft.Search/Search/SearchService.tsp#L337) — `POST` (action)
    - [`listBySubscription`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/search/resource-manager/Microsoft.Search/Search/SearchService.tsp#L242) — `GET` (list)
    - [`listSupported`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/search/resource-manager/Microsoft.Search/Search/SearchService.tsp#L400) — `GET` (action)
    - [`queryKeysDelete`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/search/resource-manager/Microsoft.Search/Search/SearchService.tsp#L362) — `DELETE` (action)
    - [`regenerate`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/search/resource-manager/Microsoft.Search/Search/SearchService.tsp#L288) — `POST` (action)
    - [`update`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/search/resource-manager/Microsoft.Search/Search/SearchService.tsp#L174) — `PATCH` (update)
    - [`upgrade`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/search/resource-manager/Microsoft.Search/Search/SearchService.tsp#L388) — `POST` (action)

### MAR-49BAE80914D74329

**Operation:** [`Microsoft.Search.SearchServices.listSupported`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/search/resource-manager/Microsoft.Search/Search/SearchService.tsp#L411)  
**Location:** [`specification/search/resource-manager/Microsoft.Search/Search/SearchService.tsp:411:3`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/search/resource-manager/Microsoft.Search/Search/SearchService.tsp#L411)  
**HTTP:** `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Search/searchServices/{searchServiceName}/privateLinkResources`  
**Diagnostic (warning, model-as-resource):** This GET operation looks like a resource operation. Use @armResourceList or the corresponding standard ARM resource operation template instead of an action or unregistered operation.  
**Correlation:** `matched`  
**Recommendation (correct-resource-operation-decorator):** Review whether this operation is intended to be a resource lifecycle or list operation. If so, use `@armResourceList` with the exact appropriate registered resource model, or use a matching standard ARM resource operation template. If it is genuinely an action, preserve its current route and HTTP verb and review whether the inferred resource shape is intentional; changing the verb is not an automatic fix. The suggested remediation has not been validated.

**Evidence:**

- The semantic operation resolves to `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Search/searchServices/{searchServiceName}/privateLinkResources`.
- The rule classified this operation as resource-shaped using decorators and parameter metadata. This is not proof of intended scope; classification requires review.
- The diagnostic reports HTTP verb `GET`.
- The rule recommends `@armResourceList` from the matched route and response shape.
- 1 resolved resource record(s) contain the exact semantic operation.

**Correlated resource records and operations:**

- [`Microsoft.Search/searchServices`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/search/resource-manager/Microsoft.Search/Search/SearchService.tsp#L13)
  - Scope: resource group scope
  - Resource instance path: `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Search/searchServices/{searchServiceName}`
  - Operations:
    - [`adminKeysGet`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/search/resource-manager/Microsoft.Search/Search/SearchService.tsp#L264) — `POST` (action)
    - [`createOrUpdate`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/search/resource-manager/Microsoft.Search/Search/SearchService.tsp#L151) — `PUT` (createOrUpdate)
    - [`delete`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/search/resource-manager/Microsoft.Search/Search/SearchService.tsp#L197) — `DELETE` (delete)
    - [`get`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/search/resource-manager/Microsoft.Search/Search/SearchService.tsp#L130) — `GET` (read)
    - [`listByResourceGroup`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/search/resource-manager/Microsoft.Search/Search/SearchService.tsp#L220) — `GET` (list)
    - [`listBySearchService`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/search/resource-manager/Microsoft.Search/Search/SearchService.tsp#L337) — `POST` (action)
    - [`listBySubscription`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/search/resource-manager/Microsoft.Search/Search/SearchService.tsp#L242) — `GET` (list)
    - [`listSupported`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/search/resource-manager/Microsoft.Search/Search/SearchService.tsp#L400) — `GET` (action)
    - [`queryKeysDelete`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/search/resource-manager/Microsoft.Search/Search/SearchService.tsp#L362) — `DELETE` (action)
    - [`regenerate`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/search/resource-manager/Microsoft.Search/Search/SearchService.tsp#L288) — `POST` (action)
    - [`update`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/search/resource-manager/Microsoft.Search/Search/SearchService.tsp#L174) — `PATCH` (update)
    - [`upgrade`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/search/resource-manager/Microsoft.Search/Search/SearchService.tsp#L388) — `POST` (action)
