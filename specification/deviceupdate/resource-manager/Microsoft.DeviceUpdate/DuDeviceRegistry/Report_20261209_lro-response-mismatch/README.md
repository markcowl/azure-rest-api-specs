# lro-response-mismatch details

- Spec: `specification/deviceupdate/resource-manager/Microsoft.DeviceUpdate/DuDeviceRegistry`
- Source commit: `cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5`
- Status: `succeeded-findings`
- Rule: `@azure-tools/typespec-azure-resource-manager/lro-response-mismatch`
- Operation correlation: `semantic-operation-identity`
- [Aggregate report](../../../../../../documentation/typespec-arm-resource-data/Report_20261209_lro-response-mismatch/README.md)
- [Machine-readable diagnostics](diagnostics.json)

## Findings

### LRO-9F054701E88079DA

**Operation:** [`Microsoft.DeviceUpdate.UpdateInstances.linkInitiate`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/deviceupdate/resource-manager/Microsoft.DeviceUpdate/DuDeviceRegistry/UpdateInstances.tsp#L109)<br>
**Location:** [`specification/deviceupdate/resource-manager/Microsoft.DeviceUpdate/DuDeviceRegistry/UpdateInstances.tsp:109:3`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/deviceupdate/resource-manager/Microsoft.DeviceUpdate/DuDeviceRegistry/UpdateInstances.tsp#L109)<br>
**HTTP:** `POST /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DeviceUpdate/updateInstances/{updateInstanceName}/linkInitiate`<br>
**Diagnostic (warning, default):** The final result type of a long-running POST operation does not match the response. Specify the FinalResult in the LroHeaders parameter to match the response type. For example: 'LroHeaders = ArmLroLocationHeader<FinalResult = ResponseType>'.<br>
**Correlation:** `matched`<br>
**Recommendation (align-lro-final-result):** Preserve the HTTP response contract and existing polling headers. Set the final result to `Microsoft.DeviceUpdate.AccountLinking` in the 202 LRO response metadata, preferably through the standard async template. For an existing location-header override, use `ArmLroLocationHeader<FinalResult = Microsoft.DeviceUpdate.AccountLinking>` within the existing `LroHeaders` expression; retain other header intersections. For a low-level response, configure the corresponding accepted/created response header metadata instead of adding an unsupported template argument. Confirm this matches the service's final polling payload, compare emitted OpenAPI and generated SDK poller results, and recompile. This is a suggested, not applied or service-validated, fix.

**Evidence:**

- Resolved LRO final result: `void`.
- HTTP responses: `200: Microsoft.DeviceUpdate.AccountLinking`, `202: void`, `*: Azure.ResourceManager.CommonTypes.ErrorResponse`.
- Rule-expected result: `Microsoft.DeviceUpdate.AccountLinking`.

**Authored declaration:**

```tsp
/**
   * Initiate account linking. Validates and persists binding, sets linkingState=InProgress.
   */
  @access(Access.internal)
  @action("linkInitiate")
  linkInitiate is ArmResourceActionAsync<
    UpdateInstance,
    LinkInitiateRequest,
    AccountLinking,
    LroHeaders = ArmAsyncOperationHeader &
      ArmLroLocationHeader &
      Azure.Core.Foundations.RetryAfterHeader
  >
```

**Correlated resource records and operations:**

- [`Microsoft.DeviceUpdate/updateInstances`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/deviceupdate/resource-manager/Microsoft.DeviceUpdate/DuDeviceRegistry/UpdateInstances.tsp#L16)
  - Scope: resource group scope
  - Resource instance path: `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DeviceUpdate/updateInstances/{updateInstanceName}`
  - Operations:
    - [`create`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/deviceupdate/resource-manager/Microsoft.DeviceUpdate/DuDeviceRegistry/UpdateInstances.tsp#L55) — `PUT` (createOrUpdate)
    - [`delete`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/deviceupdate/resource-manager/Microsoft.DeviceUpdate/DuDeviceRegistry/UpdateInstances.tsp#L72) — `DELETE` (delete)
    - [`get`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/deviceupdate/resource-manager/Microsoft.DeviceUpdate/DuDeviceRegistry/UpdateInstances.tsp#L50) — `GET` (read)
    - [`linkInitiate`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/deviceupdate/resource-manager/Microsoft.DeviceUpdate/DuDeviceRegistry/UpdateInstances.tsp#L104) — `POST` (action)
    - [`linkNotify`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/deviceupdate/resource-manager/Microsoft.DeviceUpdate/DuDeviceRegistry/UpdateInstances.tsp#L118) — `POST` (action)
    - [`linkPreflight`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/deviceupdate/resource-manager/Microsoft.DeviceUpdate/DuDeviceRegistry/UpdateInstances.tsp#L93) — `POST` (action)
    - [`linkUpdate`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/deviceupdate/resource-manager/Microsoft.DeviceUpdate/DuDeviceRegistry/UpdateInstances.tsp#L132) — `POST` (action)
    - [`listByResourceGroup`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/deviceupdate/resource-manager/Microsoft.DeviceUpdate/DuDeviceRegistry/UpdateInstances.tsp#L77) — `GET` (list)
    - [`listBySubscription`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/deviceupdate/resource-manager/Microsoft.DeviceUpdate/DuDeviceRegistry/UpdateInstances.tsp#L82) — `GET` (list)
    - [`update`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/deviceupdate/resource-manager/Microsoft.DeviceUpdate/DuDeviceRegistry/UpdateInstances.tsp#L60) — `PATCH` (update)

### LRO-950076F05BE91AC8

**Operation:** [`Microsoft.DeviceUpdate.UpdateInstances.linkNotify`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/deviceupdate/resource-manager/Microsoft.DeviceUpdate/DuDeviceRegistry/UpdateInstances.tsp#L123)<br>
**Location:** [`specification/deviceupdate/resource-manager/Microsoft.DeviceUpdate/DuDeviceRegistry/UpdateInstances.tsp:123:3`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/deviceupdate/resource-manager/Microsoft.DeviceUpdate/DuDeviceRegistry/UpdateInstances.tsp#L123)<br>
**HTTP:** `POST /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DeviceUpdate/updateInstances/{updateInstanceName}/linkNotify`<br>
**Diagnostic (warning, default):** The final result type of a long-running POST operation does not match the response. Specify the FinalResult in the LroHeaders parameter to match the response type. For example: 'LroHeaders = ArmLroLocationHeader<FinalResult = ResponseType>'.<br>
**Correlation:** `matched`<br>
**Recommendation (align-lro-final-result):** Preserve the HTTP response contract and existing polling headers. Set the final result to `Microsoft.DeviceUpdate.AccountLinking` in the 202 LRO response metadata, preferably through the standard async template. For an existing location-header override, use `ArmLroLocationHeader<FinalResult = Microsoft.DeviceUpdate.AccountLinking>` within the existing `LroHeaders` expression; retain other header intersections. For a low-level response, configure the corresponding accepted/created response header metadata instead of adding an unsupported template argument. Confirm this matches the service's final polling payload, compare emitted OpenAPI and generated SDK poller results, and recompile. This is a suggested, not applied or service-validated, fix.

**Evidence:**

- Resolved LRO final result: `void`.
- HTTP responses: `200: Microsoft.DeviceUpdate.AccountLinking`, `202: void`, `*: Azure.ResourceManager.CommonTypes.ErrorResponse`.
- Rule-expected result: `Microsoft.DeviceUpdate.AccountLinking`.

**Authored declaration:**

```tsp
/**
   * Notify linking state change (commit, fail, or namespaceDeleted).
   */
  @access(Access.internal)
  @action("linkNotify")
  linkNotify is ArmResourceActionAsync<
    UpdateInstance,
    LinkNotifyRequest,
    AccountLinking,
    LroHeaders = ArmAsyncOperationHeader &
      ArmLroLocationHeader &
      Azure.Core.Foundations.RetryAfterHeader
  >
```

**Correlated resource records and operations:**

- [`Microsoft.DeviceUpdate/updateInstances`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/deviceupdate/resource-manager/Microsoft.DeviceUpdate/DuDeviceRegistry/UpdateInstances.tsp#L16)
  - Scope: resource group scope
  - Resource instance path: `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DeviceUpdate/updateInstances/{updateInstanceName}`
  - Operations:
    - [`create`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/deviceupdate/resource-manager/Microsoft.DeviceUpdate/DuDeviceRegistry/UpdateInstances.tsp#L55) — `PUT` (createOrUpdate)
    - [`delete`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/deviceupdate/resource-manager/Microsoft.DeviceUpdate/DuDeviceRegistry/UpdateInstances.tsp#L72) — `DELETE` (delete)
    - [`get`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/deviceupdate/resource-manager/Microsoft.DeviceUpdate/DuDeviceRegistry/UpdateInstances.tsp#L50) — `GET` (read)
    - [`linkInitiate`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/deviceupdate/resource-manager/Microsoft.DeviceUpdate/DuDeviceRegistry/UpdateInstances.tsp#L104) — `POST` (action)
    - [`linkNotify`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/deviceupdate/resource-manager/Microsoft.DeviceUpdate/DuDeviceRegistry/UpdateInstances.tsp#L118) — `POST` (action)
    - [`linkPreflight`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/deviceupdate/resource-manager/Microsoft.DeviceUpdate/DuDeviceRegistry/UpdateInstances.tsp#L93) — `POST` (action)
    - [`linkUpdate`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/deviceupdate/resource-manager/Microsoft.DeviceUpdate/DuDeviceRegistry/UpdateInstances.tsp#L132) — `POST` (action)
    - [`listByResourceGroup`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/deviceupdate/resource-manager/Microsoft.DeviceUpdate/DuDeviceRegistry/UpdateInstances.tsp#L77) — `GET` (list)
    - [`listBySubscription`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/deviceupdate/resource-manager/Microsoft.DeviceUpdate/DuDeviceRegistry/UpdateInstances.tsp#L82) — `GET` (list)
    - [`update`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/deviceupdate/resource-manager/Microsoft.DeviceUpdate/DuDeviceRegistry/UpdateInstances.tsp#L60) — `PATCH` (update)

### LRO-454F9FA790634227

**Operation:** [`Microsoft.DeviceUpdate.UpdateInstances.linkUpdate`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/deviceupdate/resource-manager/Microsoft.DeviceUpdate/DuDeviceRegistry/UpdateInstances.tsp#L137)<br>
**Location:** [`specification/deviceupdate/resource-manager/Microsoft.DeviceUpdate/DuDeviceRegistry/UpdateInstances.tsp:137:3`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/deviceupdate/resource-manager/Microsoft.DeviceUpdate/DuDeviceRegistry/UpdateInstances.tsp#L137)<br>
**HTTP:** `POST /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DeviceUpdate/updateInstances/{updateInstanceName}/linkUpdate`<br>
**Diagnostic (warning, default):** The final result type of a long-running POST operation does not match the response. Specify the FinalResult in the LroHeaders parameter to match the response type. For example: 'LroHeaders = ArmLroLocationHeader<FinalResult = ResponseType>'.<br>
**Correlation:** `matched`<br>
**Recommendation (align-lro-final-result):** Preserve the HTTP response contract and existing polling headers. Set the final result to `Microsoft.DeviceUpdate.UpdateInstanceLinkUpdateResponse` in the 202 LRO response metadata, preferably through the standard async template. For an existing location-header override, use `ArmLroLocationHeader<FinalResult = Microsoft.DeviceUpdate.UpdateInstanceLinkUpdateResponse>` within the existing `LroHeaders` expression; retain other header intersections. For a low-level response, configure the corresponding accepted/created response header metadata instead of adding an unsupported template argument. Confirm this matches the service's final polling payload, compare emitted OpenAPI and generated SDK poller results, and recompile. This is a suggested, not applied or service-validated, fix.

**Evidence:**

- Resolved LRO final result: `void`.
- HTTP responses: `200: Microsoft.DeviceUpdate.UpdateInstanceLinkUpdateResponse`, `202: void`, `*: Azure.ResourceManager.CommonTypes.ErrorResponse`.
- Rule-expected result: `Microsoft.DeviceUpdate.UpdateInstanceLinkUpdateResponse`.

**Authored declaration:**

```tsp
/**
   * Update linking properties (e.g., identity rotation).
   */
  @access(Access.internal)
  @action("linkUpdate")
  linkUpdate is ArmResourceActionAsync<
    UpdateInstance,
    LinkUpdateRequest,
    UpdateInstanceLinkUpdateResponse,
    LroHeaders = ArmAsyncOperationHeader &
      ArmLroLocationHeader &
      Azure.Core.Foundations.RetryAfterHeader
  >
```

**Correlated resource records and operations:**

- [`Microsoft.DeviceUpdate/updateInstances`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/deviceupdate/resource-manager/Microsoft.DeviceUpdate/DuDeviceRegistry/UpdateInstances.tsp#L16)
  - Scope: resource group scope
  - Resource instance path: `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DeviceUpdate/updateInstances/{updateInstanceName}`
  - Operations:
    - [`create`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/deviceupdate/resource-manager/Microsoft.DeviceUpdate/DuDeviceRegistry/UpdateInstances.tsp#L55) — `PUT` (createOrUpdate)
    - [`delete`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/deviceupdate/resource-manager/Microsoft.DeviceUpdate/DuDeviceRegistry/UpdateInstances.tsp#L72) — `DELETE` (delete)
    - [`get`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/deviceupdate/resource-manager/Microsoft.DeviceUpdate/DuDeviceRegistry/UpdateInstances.tsp#L50) — `GET` (read)
    - [`linkInitiate`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/deviceupdate/resource-manager/Microsoft.DeviceUpdate/DuDeviceRegistry/UpdateInstances.tsp#L104) — `POST` (action)
    - [`linkNotify`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/deviceupdate/resource-manager/Microsoft.DeviceUpdate/DuDeviceRegistry/UpdateInstances.tsp#L118) — `POST` (action)
    - [`linkPreflight`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/deviceupdate/resource-manager/Microsoft.DeviceUpdate/DuDeviceRegistry/UpdateInstances.tsp#L93) — `POST` (action)
    - [`linkUpdate`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/deviceupdate/resource-manager/Microsoft.DeviceUpdate/DuDeviceRegistry/UpdateInstances.tsp#L132) — `POST` (action)
    - [`listByResourceGroup`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/deviceupdate/resource-manager/Microsoft.DeviceUpdate/DuDeviceRegistry/UpdateInstances.tsp#L77) — `GET` (list)
    - [`listBySubscription`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/deviceupdate/resource-manager/Microsoft.DeviceUpdate/DuDeviceRegistry/UpdateInstances.tsp#L82) — `GET` (list)
    - [`update`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/deviceupdate/resource-manager/Microsoft.DeviceUpdate/DuDeviceRegistry/UpdateInstances.tsp#L60) — `PATCH` (update)
