# use-operation-decorator details

- Spec: `specification/search/resource-manager/Microsoft.Search/Search`
- Source commit: `4cc015901d05fa33f72a4c24f0fcd6b1ba441e64`
- Status: `succeeded-findings`
- Rule: `@azure-tools/typespec-azure-resource-manager/use-operation-decorator`
- Operation correlation: `semantic-operation-identity`
- [Aggregate report](../../../../../../documentation/typespec-arm-resource-data/Report_20261211_use-operation-decorator/README.md)
- [Machine-readable diagnostics](diagnostics.json)

## Findings

### UOD-3801898946AB4B4A

**Operation:** [`Microsoft.Search.SearchServices.create`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/search/resource-manager/Microsoft.Search/Search/SearchService.tsp#L312)  
**Location:** [`specification/search/resource-manager/Microsoft.Search/Search/SearchService.tsp:312:3`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/search/resource-manager/Microsoft.Search/Search/SearchService.tsp#L312)  
**HTTP:** `POST /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Search/searchServices/{searchServiceName}/createQueryKey/{name}`  
**Diagnostic (warning, invalid-operation-type):** Resource POST operation decorator @legacyResourceOperation must use operationType "action".  
**Correlation:** `matched`  
**Recommendation (correct-generic-operation-type):** If the resource classification and HTTP verb are intended, correct operationType on `@legacyResourceOperation` to `"action"`. Choose the value matching actual semantics (GET permits read, list, or action), retain the exact resource model arguments, and inspect inherited template registrations. Do not add a public decorator alone: every generic decorator's operationType is checked. The suggested remediation has not been validated.

**Evidence:**

- The semantic operation resolves to `POST /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Search/searchServices/{searchServiceName}/createQueryKey/{name}`.
- The rule classified this operation as resource-shaped using decorators and parameter metadata. This is not proof of intended scope; classification requires review.
- The diagnostic reports HTTP verb `POST`.
- 1 resolved resource record(s) contain the exact semantic operation.

**Correlated resource records and operations:**

- [`Microsoft.Search/searchServices/createQueryKey`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/search/resource-manager/Microsoft.Search/Search/SearchService.tsp#L13)
  - Scope: resource group scope
  - Resource instance path: `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Search/searchServices/{searchServiceName}/createQueryKey/{name}`
  - Operations:
    - [`create`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/search/resource-manager/Microsoft.Search/Search/SearchService.tsp#L304) — `POST` (createOrUpdate)

### UOD-5B7F77A925B17D0F

**Operation:** [`Microsoft.Search.SearchServices.queryKeysDelete`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/search/resource-manager/Microsoft.Search/Search/SearchService.tsp#L361)  
**Location:** [`specification/search/resource-manager/Microsoft.Search/Search/SearchService.tsp:361:3`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/search/resource-manager/Microsoft.Search/Search/SearchService.tsp#L361)  
**HTTP:** `DELETE /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Search/searchServices/{searchServiceName}/deleteQueryKey/{key}`  
**Diagnostic (warning, invalid-operation-type):** Resource DELETE operation decorator @legacyResourceOperation must use operationType "delete".  
**Correlation:** `matched`  
**Recommendation (correct-generic-operation-type):** If the resource classification and HTTP verb are intended, correct operationType on `@legacyResourceOperation` to `"delete"`. Choose the value matching actual semantics (GET permits read, list, or action), retain the exact resource model arguments, and inspect inherited template registrations. Do not add a public decorator alone: every generic decorator's operationType is checked. The suggested remediation has not been validated.

**Evidence:**

- The semantic operation resolves to `DELETE /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Search/searchServices/{searchServiceName}/deleteQueryKey/{key}`.
- The rule classified this operation as resource-shaped using decorators and parameter metadata. This is not proof of intended scope; classification requires review.
- The diagnostic reports HTTP verb `DELETE`.
- 1 resolved resource record(s) contain the exact semantic operation.

**Correlated resource records and operations:**

- [`Microsoft.Search/searchServices`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/search/resource-manager/Microsoft.Search/Search/SearchService.tsp#L13)
  - Scope: resource group scope
  - Resource instance path: `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Search/searchServices/{searchServiceName}`
  - Operations:
    - [`adminKeysGet`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/search/resource-manager/Microsoft.Search/Search/SearchService.tsp#L258) — `POST` (action)
    - [`createOrUpdate`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/search/resource-manager/Microsoft.Search/Search/SearchService.tsp#L150) — `PUT` (createOrUpdate)
    - [`delete`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/search/resource-manager/Microsoft.Search/Search/SearchService.tsp#L194) — `DELETE` (delete)
    - [`get`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/search/resource-manager/Microsoft.Search/Search/SearchService.tsp#L130) — `GET` (read)
    - [`listByResourceGroup`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/search/resource-manager/Microsoft.Search/Search/SearchService.tsp#L216) — `GET` (list)
    - [`listBySearchService`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/search/resource-manager/Microsoft.Search/Search/SearchService.tsp#L328) — `POST` (action)
    - [`listBySubscription`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/search/resource-manager/Microsoft.Search/Search/SearchService.tsp#L237) — `GET` (list)
    - [`listSupported`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/search/resource-manager/Microsoft.Search/Search/SearchService.tsp#L388) — `GET` (action)
    - [`queryKeysDelete`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/search/resource-manager/Microsoft.Search/Search/SearchService.tsp#L352) — `DELETE` (action)
    - [`regenerate`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/search/resource-manager/Microsoft.Search/Search/SearchService.tsp#L281) — `POST` (action)
    - [`update`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/search/resource-manager/Microsoft.Search/Search/SearchService.tsp#L172) — `PATCH` (update)
    - [`upgrade`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/search/resource-manager/Microsoft.Search/Search/SearchService.tsp#L377) — `POST` (action)
