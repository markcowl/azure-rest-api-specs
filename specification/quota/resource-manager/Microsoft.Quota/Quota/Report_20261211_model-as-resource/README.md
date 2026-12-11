# model-as-resource details

- Spec: `specification/quota/resource-manager/Microsoft.Quota/Quota`
- Source commit: `9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f`
- Status: `succeeded-findings`
- Rule: `@azure-tools/typespec-azure-resource-manager/model-as-resource`
- Operation correlation: `semantic-operation-identity`
- [Aggregate report](../../../../../../documentation/typespec-arm-resource-data/Report_20261211_model-as-resource/README.md)
- [Machine-readable diagnostics](diagnostics.json)

## Findings

### MAR-DF1D8EA90AAACD53

**Operation:** [`Microsoft.Quota.GroupQuotasEntities.groupQuotaLimitsRequestList`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/quota/resource-manager/Microsoft.Quota/Quota/GroupQuotasEntity.tsp#L127)  
**Location:** [`specification/quota/resource-manager/Microsoft.Quota/Quota/GroupQuotasEntity.tsp:127:3`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/quota/resource-manager/Microsoft.Quota/Quota/GroupQuotasEntity.tsp#L127)  
**HTTP:** `GET /providers/Microsoft.Management/managementGroups/{managementGroupId}/providers/Microsoft.Quota/groupQuotas/{groupQuotaName}/resourceProviders/{resourceProviderName}/groupQuotaRequests`  
**Diagnostic (warning, model-as-resource):** This GET operation looks like a resource operation. Use @armResourceList or the corresponding standard ARM resource operation template instead of an action or unregistered operation.  
**Correlation:** `matched`  
**Recommendation (correct-resource-operation-decorator):** Review whether this operation is intended to be a resource lifecycle or list operation. If so, use `@armResourceList` with the exact appropriate registered resource model, or use a matching standard ARM resource operation template. If it is genuinely an action, preserve its current route and HTTP verb and review whether the inferred resource shape is intentional; changing the verb is not an automatic fix. The suggested remediation has not been validated.

**Evidence:**

- The semantic operation resolves to `GET /providers/Microsoft.Management/managementGroups/{managementGroupId}/providers/Microsoft.Quota/groupQuotas/{groupQuotaName}/resourceProviders/{resourceProviderName}/groupQuotaRequests`.
- The rule classified this operation as resource-shaped using decorators and parameter metadata. This is not proof of intended scope; classification requires review.
- The diagnostic reports HTTP verb `GET`.
- The rule recommends `@armResourceList` from the matched route and response shape.
- 1 resolved resource record(s) contain the exact semantic operation.

**Correlated resource records and operations:**

- [`Microsoft.Quota/groupQuotas`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/quota/resource-manager/Microsoft.Quota/Quota/GroupQuotasEntity.tsp#L13)
  - Scope: management group scope
  - Resource instance path: `/providers/Microsoft.Management/managementGroups/{managementGroupId}/providers/Microsoft.Quota/groupQuotas/{groupQuotaName}`
  - Operations:
    - [`createOrUpdate`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/quota/resource-manager/Microsoft.Quota/Quota/GroupQuotasEntity.tsp#L67) — `PUT` (createOrUpdate)
    - [`delete`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/quota/resource-manager/Microsoft.Quota/Quota/GroupQuotasEntity.tsp#L100) — `DELETE` (delete)
    - [`get`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/quota/resource-manager/Microsoft.Quota/Quota/GroupQuotasEntity.tsp#L59) — `GET` (read)
    - [`groupQuotaLimitsRequestList`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/quota/resource-manager/Microsoft.Quota/Quota/GroupQuotasEntity.tsp#L121) — `GET` (action)
    - [`groupQuotaUsagesList`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/quota/resource-manager/Microsoft.Quota/Quota/GroupQuotasEntity.tsp#L150) — `GET` (action)
    - [`list`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/quota/resource-manager/Microsoft.Quota/Quota/GroupQuotasEntity.tsp#L112) — `GET` (list)
    - [`update`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/quota/resource-manager/Microsoft.Quota/Quota/GroupQuotasEntity.tsp#L84) — `PATCH` (update)
