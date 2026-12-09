# lro-response-mismatch details

- Spec: `specification/azuredatatransfer/resource-manager/Microsoft.AzureDataTransfer/AzureDataTransfer`
- Source commit: `cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5`
- Status: `succeeded-findings`
- Rule: `@azure-tools/typespec-azure-resource-manager/lro-response-mismatch`
- Operation correlation: `semantic-operation-identity`
- [Aggregate report](../../../../../../documentation/typespec-arm-resource-data/Report_20261209_lro-response-mismatch/README.md)
- [Machine-readable diagnostics](diagnostics.json)

## Findings

### LRO-E9BFFF44BA29DB7E

**Operation:** [`Microsoft.AzureDataTransfer.Connections.update`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azuredatatransfer/resource-manager/Microsoft.AzureDataTransfer/AzureDataTransfer/Connection.tsp#L45)<br>
**Location:** [`specification/azuredatatransfer/resource-manager/Microsoft.AzureDataTransfer/AzureDataTransfer/Connection.tsp:45:3`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azuredatatransfer/resource-manager/Microsoft.AzureDataTransfer/AzureDataTransfer/Connection.tsp#L45)<br>
**HTTP:** `PATCH /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AzureDataTransfer/connections/{connectionName}`<br>
**Diagnostic (warning, mismatchedPatchOperation):** The final result type of operation update does not match the resource type. Please use standard Async templates or set the FinalResult type in the 202 response.<br>
**Correlation:** `matched`<br>
**Recommendation (align-lro-final-result):** Preserve the HTTP response contract and existing polling headers. Set the final result to `Microsoft.AzureDataTransfer.Connection` in the 202 LRO response metadata, preferably through the standard async template. For an existing location-header override, use `ArmLroLocationHeader<FinalResult = Microsoft.AzureDataTransfer.Connection>` within the existing `LroHeaders` expression; retain other header intersections. For a low-level response, configure the corresponding accepted/created response header metadata instead of adding an unsupported template argument. Confirm this matches the service's final polling payload, compare emitted OpenAPI and generated SDK poller results, and recompile. This is a suggested, not applied or service-validated, fix.

**Evidence:**

- Resolved LRO final result: `void`.
- HTTP responses: `200: Microsoft.AzureDataTransfer.Connection`, `202: Microsoft.AzureDataTransfer.Connection`, `*: Azure.ResourceManager.CommonTypes.ErrorResponse`.
- Rule-expected result: `Microsoft.AzureDataTransfer.Connection`.

**Authored declaration:**

```tsp
/**
   * Updates the connection resource.
   */
  #suppress "@azure-tools/typespec-azure-resource-manager/no-response-body" "Prior OpenAPI2 Json spec provides the resource back in the LRO response."
  @patch(#{ implicitOptionality: false })
  update is ArmCustomPatchAsync<
    Connection,
    PatchModel = ConnectionsPatch,
    Response =
      | ArmResponse<Connection>
      | (ArmAcceptedLroResponse & {
          @bodyRoot
          _: Connection;
        })
  >
```

**Correlated resource records and operations:**

- [`Microsoft.AzureDataTransfer/connections`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azuredatatransfer/resource-manager/Microsoft.AzureDataTransfer/AzureDataTransfer/Connection.tsp#L14)
  - Scope: resource group scope
  - Resource instance path: `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AzureDataTransfer/connections/{connectionName}`
  - Operations:
    - [`createOrUpdate`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azuredatatransfer/resource-manager/Microsoft.AzureDataTransfer/AzureDataTransfer/Connection.tsp#L35) — `PUT` (createOrUpdate)
    - [`delete`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azuredatatransfer/resource-manager/Microsoft.AzureDataTransfer/AzureDataTransfer/Connection.tsp#L56) — `DELETE` (delete)
    - [`get`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azuredatatransfer/resource-manager/Microsoft.AzureDataTransfer/AzureDataTransfer/Connection.tsp#L30) — `GET` (read)
    - [`link`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azuredatatransfer/resource-manager/Microsoft.AzureDataTransfer/AzureDataTransfer/Connection.tsp#L71) — `POST` (action)
    - [`list`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azuredatatransfer/resource-manager/Microsoft.AzureDataTransfer/AzureDataTransfer/Connection.tsp#L76) — `POST` (action)
    - [`listByResourceGroup`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azuredatatransfer/resource-manager/Microsoft.AzureDataTransfer/AzureDataTransfer/Connection.tsp#L61) — `GET` (list)
    - [`listBySubscription`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azuredatatransfer/resource-manager/Microsoft.AzureDataTransfer/AzureDataTransfer/Connection.tsp#L66) — `GET` (list)
    - [`listPendingFlowsList`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azuredatatransfer/resource-manager/Microsoft.AzureDataTransfer/AzureDataTransfer/Connection.tsp#L89) — `POST` (action)
    - [`update`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azuredatatransfer/resource-manager/Microsoft.AzureDataTransfer/AzureDataTransfer/Connection.tsp#L40) — `PATCH` (update)

### LRO-F371C0CBAFB8BC6A

**Operation:** [`Microsoft.AzureDataTransfer.Flows.update`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azuredatatransfer/resource-manager/Microsoft.AzureDataTransfer/AzureDataTransfer/Flow.tsp#L47)<br>
**Location:** [`specification/azuredatatransfer/resource-manager/Microsoft.AzureDataTransfer/AzureDataTransfer/Flow.tsp:47:3`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azuredatatransfer/resource-manager/Microsoft.AzureDataTransfer/AzureDataTransfer/Flow.tsp#L47)<br>
**HTTP:** `PATCH /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AzureDataTransfer/connections/{connectionName}/flows/{flowName}`<br>
**Diagnostic (warning, mismatchedPatchOperation):** The final result type of operation update does not match the resource type. Please use standard Async templates or set the FinalResult type in the 202 response.<br>
**Correlation:** `matched`<br>
**Recommendation (align-lro-final-result):** Preserve the HTTP response contract and existing polling headers. Set the final result to `Microsoft.AzureDataTransfer.Flow` in the 202 LRO response metadata, preferably through the standard async template. For an existing location-header override, use `ArmLroLocationHeader<FinalResult = Microsoft.AzureDataTransfer.Flow>` within the existing `LroHeaders` expression; retain other header intersections. For a low-level response, configure the corresponding accepted/created response header metadata instead of adding an unsupported template argument. Confirm this matches the service's final polling payload, compare emitted OpenAPI and generated SDK poller results, and recompile. This is a suggested, not applied or service-validated, fix.

**Evidence:**

- Resolved LRO final result: `void`.
- HTTP responses: `200: Microsoft.AzureDataTransfer.Flow`, `202: Microsoft.AzureDataTransfer.Flow`, `*: Azure.ResourceManager.CommonTypes.ErrorResponse`.
- Rule-expected result: `Microsoft.AzureDataTransfer.Flow`.

**Authored declaration:**

```tsp
/**
   * Updates the flow resource.
   */
  #suppress "@azure-tools/typespec-azure-resource-manager/no-response-body" "Prior OpenAPI2 Json spec provides the resource back in the LRO response."
  @patch(#{ implicitOptionality: false })
  update is ArmCustomPatchAsync<
    Flow,
    PatchModel = FlowsPatch,
    Response =
      | ArmResponse<Flow>
      | (ArmAcceptedLroResponse & {
          @bodyRoot
          _: Flow;
        })
  >
```

**Correlated resource records and operations:**

- [`Microsoft.AzureDataTransfer/connections/flows`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azuredatatransfer/resource-manager/Microsoft.AzureDataTransfer/AzureDataTransfer/Flow.tsp#L15)
  - Scope: resource group scope
  - Resource instance path: `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AzureDataTransfer/connections/{connectionName}/flows/{flowName}`
  - Operations:
    - [`createOrUpdate`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azuredatatransfer/resource-manager/Microsoft.AzureDataTransfer/AzureDataTransfer/Flow.tsp#L37) — `PUT` (createOrUpdate)
    - [`delete`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azuredatatransfer/resource-manager/Microsoft.AzureDataTransfer/AzureDataTransfer/Flow.tsp#L58) — `DELETE` (delete)
    - [`disable`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azuredatatransfer/resource-manager/Microsoft.AzureDataTransfer/AzureDataTransfer/Flow.tsp#L68) — `POST` (action)
    - [`enable`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azuredatatransfer/resource-manager/Microsoft.AzureDataTransfer/AzureDataTransfer/Flow.tsp#L73) — `POST` (action)
    - [`generatePassphrase`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azuredatatransfer/resource-manager/Microsoft.AzureDataTransfer/AzureDataTransfer/Flow.tsp#L78) — `POST` (action)
    - [`get`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azuredatatransfer/resource-manager/Microsoft.AzureDataTransfer/AzureDataTransfer/Flow.tsp#L32) — `GET` (read)
    - [`getDestinationEndpointPorts`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azuredatatransfer/resource-manager/Microsoft.AzureDataTransfer/AzureDataTransfer/Flow.tsp#L83) — `POST` (action)
    - [`getDestinationEndpoints`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azuredatatransfer/resource-manager/Microsoft.AzureDataTransfer/AzureDataTransfer/Flow.tsp#L92) — `POST` (action)
    - [`getSourceAddresses`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azuredatatransfer/resource-manager/Microsoft.AzureDataTransfer/AzureDataTransfer/Flow.tsp#L101) — `POST` (action)
    - [`getStreamConnectionString`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azuredatatransfer/resource-manager/Microsoft.AzureDataTransfer/AzureDataTransfer/Flow.tsp#L110) — `POST` (action)
    - [`link`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azuredatatransfer/resource-manager/Microsoft.AzureDataTransfer/AzureDataTransfer/Flow.tsp#L119) — `POST` (action)
    - [`listByConnection`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azuredatatransfer/resource-manager/Microsoft.AzureDataTransfer/AzureDataTransfer/Flow.tsp#L63) — `GET` (list)
    - [`setDestinationEndpointPorts`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azuredatatransfer/resource-manager/Microsoft.AzureDataTransfer/AzureDataTransfer/Flow.tsp#L124) — `POST` (action)
    - [`setDestinationEndpoints`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azuredatatransfer/resource-manager/Microsoft.AzureDataTransfer/AzureDataTransfer/Flow.tsp#L133) — `POST` (action)
    - [`setPassphrase`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azuredatatransfer/resource-manager/Microsoft.AzureDataTransfer/AzureDataTransfer/Flow.tsp#L142) — `POST` (action)
    - [`setSourceAddresses`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azuredatatransfer/resource-manager/Microsoft.AzureDataTransfer/AzureDataTransfer/Flow.tsp#L147) — `POST` (action)
    - [`update`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azuredatatransfer/resource-manager/Microsoft.AzureDataTransfer/AzureDataTransfer/Flow.tsp#L42) — `PATCH` (update)

### LRO-8C99A6527E3421D5

**Operation:** [`Microsoft.AzureDataTransfer.Pipelines.update`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azuredatatransfer/resource-manager/Microsoft.AzureDataTransfer/AzureDataTransfer/Pipeline.tsp#L51)<br>
**Location:** [`specification/azuredatatransfer/resource-manager/Microsoft.AzureDataTransfer/AzureDataTransfer/Pipeline.tsp:51:3`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azuredatatransfer/resource-manager/Microsoft.AzureDataTransfer/AzureDataTransfer/Pipeline.tsp#L51)<br>
**HTTP:** `PATCH /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AzureDataTransfer/pipelines/{pipelineName}`<br>
**Diagnostic (warning, mismatchedPatchOperation):** The final result type of operation update does not match the resource type. Please use standard Async templates or set the FinalResult type in the 202 response.<br>
**Correlation:** `matched`<br>
**Recommendation (align-lro-final-result):** Preserve the HTTP response contract and existing polling headers. Set the final result to `Microsoft.AzureDataTransfer.Pipeline` in the 202 LRO response metadata, preferably through the standard async template. For an existing location-header override, use `ArmLroLocationHeader<FinalResult = Microsoft.AzureDataTransfer.Pipeline>` within the existing `LroHeaders` expression; retain other header intersections. For a low-level response, configure the corresponding accepted/created response header metadata instead of adding an unsupported template argument. Confirm this matches the service's final polling payload, compare emitted OpenAPI and generated SDK poller results, and recompile. This is a suggested, not applied or service-validated, fix.

**Evidence:**

- Resolved LRO final result: `void`.
- HTTP responses: `200: Microsoft.AzureDataTransfer.Pipeline`, `202: Microsoft.AzureDataTransfer.Pipeline`, `*: Azure.ResourceManager.CommonTypes.ErrorResponse`.
- Rule-expected result: `Microsoft.AzureDataTransfer.Pipeline`.

**Authored declaration:**

```tsp
/**
   * Applies partial updates to an existing Pipeline resource. This operation supports patch semantics and returns the updated Pipeline.
   */
  #suppress "@azure-tools/typespec-azure-resource-manager/no-response-body" "Prior OpenAPI2 Json spec provides the resource back in the LRO response."
  @patch(#{ implicitOptionality: false })
  update is ArmCustomPatchAsync<
    Pipeline,
    PatchModel = PipelinesPatch,
    Response =
      | ArmResponse<Pipeline>
      | (ArmAcceptedLroResponse & {
          @bodyRoot
          _: Pipeline;
        })
  >
```

**Correlated resource records and operations:**

- [`Microsoft.AzureDataTransfer/pipelines`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azuredatatransfer/resource-manager/Microsoft.AzureDataTransfer/AzureDataTransfer/Pipeline.tsp#L18)
  - Scope: resource group scope
  - Resource instance path: `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AzureDataTransfer/pipelines/{pipelineName}`
  - Operations:
    - [`approveConnection`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azuredatatransfer/resource-manager/Microsoft.AzureDataTransfer/AzureDataTransfer/Pipeline.tsp#L77) — `POST` (action)
    - [`approveTransferFlow`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azuredatatransfer/resource-manager/Microsoft.AzureDataTransfer/AzureDataTransfer/Pipeline.tsp#L86) — `POST` (action)
    - [`createOrUpdate`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azuredatatransfer/resource-manager/Microsoft.AzureDataTransfer/AzureDataTransfer/Pipeline.tsp#L41) — `PUT` (createOrUpdate)
    - [`delete`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azuredatatransfer/resource-manager/Microsoft.AzureDataTransfer/AzureDataTransfer/Pipeline.tsp#L62) — `DELETE` (delete)
    - [`executeAction`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azuredatatransfer/resource-manager/Microsoft.AzureDataTransfer/AzureDataTransfer/Pipeline.tsp#L96) — `POST` (action)
    - [`get`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azuredatatransfer/resource-manager/Microsoft.AzureDataTransfer/AzureDataTransfer/Pipeline.tsp#L36) — `GET` (read)
    - [`list`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azuredatatransfer/resource-manager/Microsoft.AzureDataTransfer/AzureDataTransfer/Pipeline.tsp#L101) — `POST` (action)
    - [`listByResourceGroup`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azuredatatransfer/resource-manager/Microsoft.AzureDataTransfer/AzureDataTransfer/Pipeline.tsp#L67) — `GET` (list)
    - [`listBySubscription`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azuredatatransfer/resource-manager/Microsoft.AzureDataTransfer/AzureDataTransfer/Pipeline.tsp#L72) — `GET` (list)
    - [`listSchemasList`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azuredatatransfer/resource-manager/Microsoft.AzureDataTransfer/AzureDataTransfer/Pipeline.tsp#L138) — `POST` (action)
    - [`listTransferFlows`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azuredatatransfer/resource-manager/Microsoft.AzureDataTransfer/AzureDataTransfer/Pipeline.tsp#L119) — `POST` (action)
    - [`rejectConnection`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azuredatatransfer/resource-manager/Microsoft.AzureDataTransfer/AzureDataTransfer/Pipeline.tsp#L150) — `POST` (action)
    - [`rejectTransferFlow`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azuredatatransfer/resource-manager/Microsoft.AzureDataTransfer/AzureDataTransfer/Pipeline.tsp#L159) — `POST` (action)
    - [`update`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azuredatatransfer/resource-manager/Microsoft.AzureDataTransfer/AzureDataTransfer/Pipeline.tsp#L46) — `PATCH` (update)
