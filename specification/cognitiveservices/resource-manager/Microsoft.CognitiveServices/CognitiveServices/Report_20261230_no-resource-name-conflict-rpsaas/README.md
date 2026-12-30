# no-resource-name-conflict details

- Spec: `specification/cognitiveservices/resource-manager/Microsoft.CognitiveServices/CognitiveServices`
- Source commit: `64f63169796b004ff32d546e12649097967dc565`
- Status: `succeeded-findings`
- Rule: `@azure-tools/typespec-azure-resource-manager/no-resource-name-conflict`
- Operation correlation: `logical-name-and-path`
- [Aggregate report](../../../../../../documentation/typespec-arm-resource-data/Report_20261230_no-resource-name-conflict-rpsaas/README.md)
- [Machine-readable diagnostics](diagnostics.json)

## Conflicts

### NRNC-CA49989EB7A4

**Logical resource name:** `CognitiveServicesAccount`  
**Diagnostic:** [`specification/cognitiveservices/resource-manager/Microsoft.CognitiveServices/CognitiveServices/Account.tsp:288:3`](https://github.com/Azure/azure-rest-api-specs-pr/blob/64f63169796b004ff32d546e12649097967dc565/specification/cognitiveservices/resource-manager/Microsoft.CognitiveServices/CognitiveServices/Account.tsp#L288)  
**Correlation:** `matched`  
**Recommendation (add-template-resource-name):** Give the operation set containing `createOrUpdate` a distinct logical resource name such as `CognitiveServicesAccountResourceGroup`. Pass that name through the `AccountOps.CreateOrUpdateSync` invocation using its `OverrideResourceName` argument, or add a `ResourceName` parameter to the containing interface template `Accounts` and forward it consistently to every lifecycle/list operation for this resource.

**Evidence:**

- `createOrUpdate` is a `PUT` createOrUpdate operation at [source](https://github.com/Azure/azure-rest-api-specs-pr/blob/64f63169796b004ff32d546e12649097967dc565/specification/cognitiveservices/resource-manager/Microsoft.CognitiveServices/CognitiveServices/Account.tsp#L288).
- It is instantiated from `AccountOps.CreateOrUpdateSync`.
- It is declared in interface `Accounts` at [source](https://github.com/Azure/azure-rest-api-specs-pr/blob/64f63169796b004ff32d546e12649097967dc565/specification/cognitiveservices/resource-manager/Microsoft.CognitiveServices/CognitiveServices/Account.tsp#L138).
- The conflicting operation resolves to `Microsoft.CognitiveServices/accounts/testRaiExternalSafetyProvider`.

**Conflicting resources and operations:**

- [`Microsoft.CognitiveServices/accounts/testRaiExternalSafetyProvider`](https://github.com/Azure/azure-rest-api-specs-pr/blob/64f63169796b004ff32d546e12649097967dc565/specification/cognitiveservices/resource-manager/Microsoft.CognitiveServices/CognitiveServices/Account.tsp#L15)
  - Scope: resource group scope
  - Resource instance path: `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.CognitiveServices/accounts/{accountName}/testRaiExternalSafetyProvider/{safetyProviderName}`
  - Operations:
    - [`createOrUpdate`](https://github.com/Azure/azure-rest-api-specs-pr/blob/64f63169796b004ff32d546e12649097967dc565/specification/cognitiveservices/resource-manager/Microsoft.CognitiveServices/CognitiveServices/Account.tsp#L288) — `PUT` (createOrUpdate)
    - [`listByResourceGroup`](https://github.com/Azure/azure-rest-api-specs-pr/blob/64f63169796b004ff32d546e12649097967dc565/specification/cognitiveservices/resource-manager/Microsoft.CognitiveServices/CognitiveServices/Account.tsp#L201) — `GET` (list)
- [`Microsoft.CognitiveServices/accounts`](https://github.com/Azure/azure-rest-api-specs-pr/blob/64f63169796b004ff32d546e12649097967dc565/specification/cognitiveservices/resource-manager/Microsoft.CognitiveServices/CognitiveServices/Account.tsp#L15)
  - Scope: resource group scope
  - Resource instance path: `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.CognitiveServices/accounts/{accountName}`
  - Operations:
    - [`create`](https://github.com/Azure/azure-rest-api-specs-pr/blob/64f63169796b004ff32d546e12649097967dc565/specification/cognitiveservices/resource-manager/Microsoft.CognitiveServices/CognitiveServices/Account.tsp#L146) — `PUT` (createOrUpdate)
    - [`delete`](https://github.com/Azure/azure-rest-api-specs-pr/blob/64f63169796b004ff32d546e12649097967dc565/specification/cognitiveservices/resource-manager/Microsoft.CognitiveServices/CognitiveServices/Account.tsp#L188) — `DELETE` (delete)
    - [`evaluateDeploymentPolicies`](https://github.com/Azure/azure-rest-api-specs-pr/blob/64f63169796b004ff32d546e12649097967dc565/specification/cognitiveservices/resource-manager/Microsoft.CognitiveServices/CognitiveServices/Account.tsp#L311) — `POST` (action)
    - [`get`](https://github.com/Azure/azure-rest-api-specs-pr/blob/64f63169796b004ff32d546e12649097967dc565/specification/cognitiveservices/resource-manager/Microsoft.CognitiveServices/CognitiveServices/Account.tsp#L140) — `GET` (read)
    - [`list`](https://github.com/Azure/azure-rest-api-specs-pr/blob/64f63169796b004ff32d546e12649097967dc565/specification/cognitiveservices/resource-manager/Microsoft.CognitiveServices/CognitiveServices/Account.tsp#L207) — `GET` (list)
    - [`listByResourceGroup`](https://github.com/Azure/azure-rest-api-specs-pr/blob/64f63169796b004ff32d546e12649097967dc565/specification/cognitiveservices/resource-manager/Microsoft.CognitiveServices/CognitiveServices/Account.tsp#L201) — `GET` (list)
    - [`listKeys`](https://github.com/Azure/azure-rest-api-specs-pr/blob/64f63169796b004ff32d546e12649097967dc565/specification/cognitiveservices/resource-manager/Microsoft.CognitiveServices/CognitiveServices/Account.tsp#L213) — `POST` (action)
    - [`listModels`](https://github.com/Azure/azure-rest-api-specs-pr/blob/64f63169796b004ff32d546e12649097967dc565/specification/cognitiveservices/resource-manager/Microsoft.CognitiveServices/CognitiveServices/Account.tsp#L262) — `GET` (action)
    - [`listSkus`](https://github.com/Azure/azure-rest-api-specs-pr/blob/64f63169796b004ff32d546e12649097967dc565/specification/cognitiveservices/resource-manager/Microsoft.CognitiveServices/CognitiveServices/Account.tsp#L229) — `GET` (action)
    - [`listUsages`](https://github.com/Azure/azure-rest-api-specs-pr/blob/64f63169796b004ff32d546e12649097967dc565/specification/cognitiveservices/resource-manager/Microsoft.CognitiveServices/CognitiveServices/Account.tsp#L242) — `GET` (action)
    - [`privateLinkResourcesList`](https://github.com/Azure/azure-rest-api-specs-pr/blob/64f63169796b004ff32d546e12649097967dc565/specification/cognitiveservices/resource-manager/Microsoft.CognitiveServices/CognitiveServices/Account.tsp#L275) — `GET` (action)
    - [`regenerateKey`](https://github.com/Azure/azure-rest-api-specs-pr/blob/64f63169796b004ff32d546e12649097967dc565/specification/cognitiveservices/resource-manager/Microsoft.CognitiveServices/CognitiveServices/Account.tsp#L219) — `POST` (action)
    - [`update`](https://github.com/Azure/azure-rest-api-specs-pr/blob/64f63169796b004ff32d546e12649097967dc565/specification/cognitiveservices/resource-manager/Microsoft.CognitiveServices/CognitiveServices/Account.tsp#L167) — `PATCH` (update)
