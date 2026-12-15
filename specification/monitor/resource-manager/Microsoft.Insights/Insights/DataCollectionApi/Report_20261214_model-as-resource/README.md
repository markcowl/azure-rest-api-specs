# model-as-resource details

- Spec: `specification/monitor/resource-manager/Microsoft.Insights/Insights/DataCollectionApi`
- Source commit: `27731940fbefb9f976cc56b92e67d51983c471d6`
- Status: `succeeded-findings`
- Rule: `@azure-tools/typespec-azure-resource-manager/model-as-resource`
- Operation correlation: `semantic-operation-identity`
- [Aggregate report](../../../../../../../documentation/typespec-arm-resource-data/Report_20261214_model-as-resource/README.md)
- [Machine-readable diagnostics](diagnostics.json)

## Findings

### MAR-861752E4A94EF003

**Operation:** [`DataCollectionApi.DataCollectionEndpointResources.listByDataCollectionEndpoint`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/monitor/resource-manager/Microsoft.Insights/Insights/DataCollectionApi/DataCollectionEndpointResource.tsp#L134)  
**Location:** [`specification/monitor/resource-manager/Microsoft.Insights/Insights/DataCollectionApi/DataCollectionEndpointResource.tsp:134:3`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/monitor/resource-manager/Microsoft.Insights/Insights/DataCollectionApi/DataCollectionEndpointResource.tsp#L134)  
**HTTP:** `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Insights/dataCollectionEndpoints/{dataCollectionEndpointName}/associations`  
**Diagnostic (warning, model-as-resource):** This GET operation looks like a resource operation. Use @armResourceList or the corresponding standard ARM resource operation template instead of an action or unregistered operation.  
**Correlation:** `matched`  
**Recommendation (correct-resource-operation-decorator):** Review whether this operation is intended to be a resource lifecycle or list operation. If so, use `@armResourceList` with the exact appropriate registered resource model, or use a matching standard ARM resource operation template. If it is genuinely an action, preserve its current route and HTTP verb and review whether the inferred resource shape is intentional; changing the verb is not an automatic fix. The suggested remediation has not been validated.

**Evidence:**

- The semantic operation resolves to `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Insights/dataCollectionEndpoints/{dataCollectionEndpointName}/associations`.
- The rule classified this operation as resource-shaped using decorators and parameter metadata. This is not proof of intended scope; classification requires review.
- The diagnostic reports HTTP verb `GET`.
- The rule recommends `@armResourceList` from the matched route and response shape.
- 1 resolved resource record(s) contain the exact semantic operation.

**Correlated resource records and operations:**

- [`Microsoft.Insights/dataCollectionEndpoints`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/monitor/resource-manager/Microsoft.Insights/Insights/DataCollectionApi/DataCollectionEndpointResource.tsp#L13)
  - Scope: resource group scope
  - Resource instance path: `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Insights/dataCollectionEndpoints/{dataCollectionEndpointName}`
  - Operations:
    - [`create`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/monitor/resource-manager/Microsoft.Insights/Insights/DataCollectionApi/DataCollectionEndpointResource.tsp#L61) — `PUT` (createOrUpdate)
    - [`delete`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/monitor/resource-manager/Microsoft.Insights/Insights/DataCollectionApi/DataCollectionEndpointResource.tsp#L89) — `DELETE` (delete)
    - [`get`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/monitor/resource-manager/Microsoft.Insights/Insights/DataCollectionApi/DataCollectionEndpointResource.tsp#L49) — `GET` (read)
    - [`listByDataCollectionEndpoint`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/monitor/resource-manager/Microsoft.Insights/Insights/DataCollectionApi/DataCollectionEndpointResource.tsp#L124) — `GET` (action)
    - [`listByResourceGroup`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/monitor/resource-manager/Microsoft.Insights/Insights/DataCollectionApi/DataCollectionEndpointResource.tsp#L101) — `GET` (list)
    - [`listBySubscription`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/monitor/resource-manager/Microsoft.Insights/Insights/DataCollectionApi/DataCollectionEndpointResource.tsp#L113) — `GET` (list)
    - [`update`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/monitor/resource-manager/Microsoft.Insights/Insights/DataCollectionApi/DataCollectionEndpointResource.tsp#L74) — `PATCH` (update)

### MAR-41C88A3A8D1B0C79

**Operation:** [`DataCollectionApi.DataCollectionRuleResources.listByRule`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/monitor/resource-manager/Microsoft.Insights/Insights/DataCollectionApi/DataCollectionRuleResource.tsp#L142)  
**Location:** [`specification/monitor/resource-manager/Microsoft.Insights/Insights/DataCollectionApi/DataCollectionRuleResource.tsp:142:3`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/monitor/resource-manager/Microsoft.Insights/Insights/DataCollectionApi/DataCollectionRuleResource.tsp#L142)  
**HTTP:** `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Insights/dataCollectionRules/{dataCollectionRuleName}/associations`  
**Diagnostic (warning, model-as-resource):** This GET operation looks like a resource operation. Use @armResourceList or the corresponding standard ARM resource operation template instead of an action or unregistered operation.  
**Correlation:** `matched`  
**Recommendation (correct-resource-operation-decorator):** Review whether this operation is intended to be a resource lifecycle or list operation. If so, use `@armResourceList` with the exact appropriate registered resource model, or use a matching standard ARM resource operation template. If it is genuinely an action, preserve its current route and HTTP verb and review whether the inferred resource shape is intentional; changing the verb is not an automatic fix. The suggested remediation has not been validated.

**Evidence:**

- The semantic operation resolves to `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Insights/dataCollectionRules/{dataCollectionRuleName}/associations`.
- The rule classified this operation as resource-shaped using decorators and parameter metadata. This is not proof of intended scope; classification requires review.
- The diagnostic reports HTTP verb `GET`.
- The rule recommends `@armResourceList` from the matched route and response shape.
- 1 resolved resource record(s) contain the exact semantic operation.

**Correlated resource records and operations:**

- [`Microsoft.Insights/dataCollectionRules`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/monitor/resource-manager/Microsoft.Insights/Insights/DataCollectionApi/DataCollectionRuleResource.tsp#L13)
  - Scope: resource group scope
  - Resource instance path: `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Insights/dataCollectionRules/{dataCollectionRuleName}`
  - Operations:
    - [`create`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/monitor/resource-manager/Microsoft.Insights/Insights/DataCollectionApi/DataCollectionRuleResource.tsp#L61) — `PUT` (createOrUpdate)
    - [`delete`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/monitor/resource-manager/Microsoft.Insights/Insights/DataCollectionApi/DataCollectionRuleResource.tsp#L89) — `DELETE` (delete)
    - [`get`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/monitor/resource-manager/Microsoft.Insights/Insights/DataCollectionApi/DataCollectionRuleResource.tsp#L49) — `GET` (read)
    - [`listByResourceGroup`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/monitor/resource-manager/Microsoft.Insights/Insights/DataCollectionApi/DataCollectionRuleResource.tsp#L109) — `GET` (list)
    - [`listByRule`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/monitor/resource-manager/Microsoft.Insights/Insights/DataCollectionApi/DataCollectionRuleResource.tsp#L132) — `GET` (action)
    - [`listBySubscription`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/monitor/resource-manager/Microsoft.Insights/Insights/DataCollectionApi/DataCollectionRuleResource.tsp#L121) — `GET` (list)
    - [`update`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/monitor/resource-manager/Microsoft.Insights/Insights/DataCollectionApi/DataCollectionRuleResource.tsp#L74) — `PATCH` (update)
