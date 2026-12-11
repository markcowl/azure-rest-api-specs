# model-as-resource details

- Spec: `specification/search/resource-manager/Microsoft.Search/Search`
- Source commit: `9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f`
- Status: `succeeded-findings`
- Rule: `@azure-tools/typespec-azure-resource-manager/model-as-resource`
- Operation correlation: `semantic-operation-identity`
- [Aggregate report](../../../../../../documentation/typespec-arm-resource-data/Report_20261211_model-as-resource/README.md)
- [Machine-readable diagnostics](diagnostics.json)

## Findings

### MAR-5F4BBDFC12BC00BB

**Operation:** [`Microsoft.Search.SearchServices.queryKeysDelete`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/search/resource-manager/Microsoft.Search/Search/SearchService.tsp#L361)  
**Location:** [`specification/search/resource-manager/Microsoft.Search/Search/SearchService.tsp:361:3`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/search/resource-manager/Microsoft.Search/Search/SearchService.tsp#L361)  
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

- [`Microsoft.Search/searchServices`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/search/resource-manager/Microsoft.Search/Search/SearchService.tsp#L13)
  - Scope: resource group scope
  - Resource instance path: `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Search/searchServices/{searchServiceName}`
  - Operations:
    - [`adminKeysGet`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/search/resource-manager/Microsoft.Search/Search/SearchService.tsp#L258) — `POST` (action)
    - [`createOrUpdate`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/search/resource-manager/Microsoft.Search/Search/SearchService.tsp#L150) — `PUT` (createOrUpdate)
    - [`delete`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/search/resource-manager/Microsoft.Search/Search/SearchService.tsp#L194) — `DELETE` (delete)
    - [`get`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/search/resource-manager/Microsoft.Search/Search/SearchService.tsp#L130) — `GET` (read)
    - [`listByResourceGroup`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/search/resource-manager/Microsoft.Search/Search/SearchService.tsp#L216) — `GET` (list)
    - [`listBySearchService`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/search/resource-manager/Microsoft.Search/Search/SearchService.tsp#L328) — `POST` (action)
    - [`listBySubscription`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/search/resource-manager/Microsoft.Search/Search/SearchService.tsp#L237) — `GET` (list)
    - [`listSupported`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/search/resource-manager/Microsoft.Search/Search/SearchService.tsp#L388) — `GET` (action)
    - [`queryKeysDelete`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/search/resource-manager/Microsoft.Search/Search/SearchService.tsp#L352) — `DELETE` (action)
    - [`regenerate`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/search/resource-manager/Microsoft.Search/Search/SearchService.tsp#L281) — `POST` (action)
    - [`update`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/search/resource-manager/Microsoft.Search/Search/SearchService.tsp#L172) — `PATCH` (update)
    - [`upgrade`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/search/resource-manager/Microsoft.Search/Search/SearchService.tsp#L377) — `POST` (action)

### MAR-D6D88CB19E95F580

**Operation:** [`Microsoft.Search.SearchServices.listSupported`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/search/resource-manager/Microsoft.Search/Search/SearchService.tsp#L398)  
**Location:** [`specification/search/resource-manager/Microsoft.Search/Search/SearchService.tsp:398:3`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/search/resource-manager/Microsoft.Search/Search/SearchService.tsp#L398)  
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

- [`Microsoft.Search/searchServices`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/search/resource-manager/Microsoft.Search/Search/SearchService.tsp#L13)
  - Scope: resource group scope
  - Resource instance path: `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Search/searchServices/{searchServiceName}`
  - Operations:
    - [`adminKeysGet`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/search/resource-manager/Microsoft.Search/Search/SearchService.tsp#L258) — `POST` (action)
    - [`createOrUpdate`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/search/resource-manager/Microsoft.Search/Search/SearchService.tsp#L150) — `PUT` (createOrUpdate)
    - [`delete`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/search/resource-manager/Microsoft.Search/Search/SearchService.tsp#L194) — `DELETE` (delete)
    - [`get`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/search/resource-manager/Microsoft.Search/Search/SearchService.tsp#L130) — `GET` (read)
    - [`listByResourceGroup`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/search/resource-manager/Microsoft.Search/Search/SearchService.tsp#L216) — `GET` (list)
    - [`listBySearchService`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/search/resource-manager/Microsoft.Search/Search/SearchService.tsp#L328) — `POST` (action)
    - [`listBySubscription`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/search/resource-manager/Microsoft.Search/Search/SearchService.tsp#L237) — `GET` (list)
    - [`listSupported`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/search/resource-manager/Microsoft.Search/Search/SearchService.tsp#L388) — `GET` (action)
    - [`queryKeysDelete`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/search/resource-manager/Microsoft.Search/Search/SearchService.tsp#L352) — `DELETE` (action)
    - [`regenerate`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/search/resource-manager/Microsoft.Search/Search/SearchService.tsp#L281) — `POST` (action)
    - [`update`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/search/resource-manager/Microsoft.Search/Search/SearchService.tsp#L172) — `PATCH` (update)
    - [`upgrade`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/search/resource-manager/Microsoft.Search/Search/SearchService.tsp#L377) — `POST` (action)
