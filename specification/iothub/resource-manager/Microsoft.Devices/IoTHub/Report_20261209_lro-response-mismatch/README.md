# lro-response-mismatch details

- Spec: `specification/iothub/resource-manager/Microsoft.Devices/IoTHub`
- Source commit: `cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5`
- Status: `succeeded-findings`
- Rule: `@azure-tools/typespec-azure-resource-manager/lro-response-mismatch`
- Operation correlation: `semantic-operation-identity`
- [Aggregate report](../../../../../../documentation/typespec-arm-resource-data/Report_20261209_lro-response-mismatch/README.md)
- [Machine-readable diagnostics](diagnostics.json)

## Findings

### LRO-307746EE5D6CA528

**Operation:** [`Microsoft.Devices.IotHubDescriptions.delete`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/iothub/resource-manager/Microsoft.Devices/IoTHub/IotHubDescription.tsp#L115)<br>
**Location:** [`specification/iothub/resource-manager/Microsoft.Devices/IoTHub/IotHubDescription.tsp:115:3`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/iothub/resource-manager/Microsoft.Devices/IoTHub/IotHubDescription.tsp#L115)<br>
**HTTP:** `DELETE /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Devices/IotHubs/{resourceName}`<br>
**Diagnostic (warning, mismatchedDeleteOperation):** The final result type of operation delete does not match the resource type. Please use standard Async templates or set the FinalResult type in the 202 response to void.<br>
**Correlation:** `matched`<br>
**Recommendation (align-lro-final-result):** Preserve the HTTP response contract and existing polling headers. Set the final result to `void` in the 202 LRO response metadata, preferably through the standard async template. For an existing location-header override, use `ArmLroLocationHeader<FinalResult = void>` within the existing `LroHeaders` expression; retain other header intersections. For a low-level response, configure the corresponding accepted/created response header metadata instead of adding an unsupported template argument. Confirm this matches the service's final polling payload, compare emitted OpenAPI and generated SDK poller results, and recompile. This is a suggested, not applied or service-validated, fix.

**Evidence:**

- Resolved LRO final result: `Microsoft.Devices.IotHubDescription`.
- HTTP responses: `200: Microsoft.Devices.IotHubDescription`, `202: Microsoft.Devices.IotHubDescription`, `204: void`, `404: Microsoft.Devices.ErrorDetails`, `*: Microsoft.Devices.ErrorDetails`.
- Rule-expected result: `void`.

**Authored declaration:**

```tsp
/**
   * Delete an IoT hub.
   */
  #suppress "@azure-tools/typespec-azure-resource-manager/no-response-body" "The published API returns the deleted resource in the body of the synchronous (200) delete response; retained to preserve backward compatibility."
  #suppress "@azure-tools/typespec-azure-resource-manager/arm-delete-operation-response-codes" "Delete response codes match the published API contract and are retained for backward compatibility."
  @summary("Delete an IoT hub")
  @tag("DELETE")
  delete is ArmResourceDeleteWithoutOkAsync<
    IotHubDescription,
    Response =
      | ArmResponse<IotHubDescription>
      | (ArmAcceptedLroResponse<LroHeaders = ArmCombinedLroHeaders<FinalResult = IotHubDescription> &
          Azure.Core.Foundations.RetryAfterHeader> &
          Body<IotHubDescription>)
      | ArmDeletedNoContentResponse
      | (NotFoundResponse & Body<ErrorDetails>),
    Error = ErrorDetails
  >
```

**Correlated resource records and operations:**

- [`Microsoft.Devices/IotHubs`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/iothub/resource-manager/Microsoft.Devices/IoTHub/IotHubDescription.tsp#L13)
  - Scope: resource group scope
  - Resource instance path: `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Devices/IotHubs/{resourceName}`
  - Operations:
    - [`createOrUpdate`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/iothub/resource-manager/Microsoft.Devices/IoTHub/IotHubDescription.tsp#L69) — `PUT` (createOrUpdate)
    - [`delete`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/iothub/resource-manager/Microsoft.Devices/IoTHub/IotHubDescription.tsp#L108) — `DELETE` (delete)
    - [`exportDevices`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/iothub/resource-manager/Microsoft.Devices/IoTHub/IotHubDescription.tsp#L288) — `POST` (action)
    - [`get`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/iothub/resource-manager/Microsoft.Devices/IoTHub/IotHubDescription.tsp#L62) — `GET` (read)
    - [`getEndpointHealth`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/iothub/resource-manager/Microsoft.Devices/IoTHub/IotHubDescription.tsp#L212) — `GET` (action)
    - [`getKeysForKeyName`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/iothub/resource-manager/Microsoft.Devices/IoTHub/IotHubDescription.tsp#L267) — `POST` (action)
    - [`getQuotaMetrics`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/iothub/resource-manager/Microsoft.Devices/IoTHub/IotHubDescription.tsp#L197) — `GET` (action)
    - [`getValidSkus`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/iothub/resource-manager/Microsoft.Devices/IoTHub/IotHubDescription.tsp#L147) — `GET` (action)
    - [`importDevices`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/iothub/resource-manager/Microsoft.Devices/IoTHub/IotHubDescription.tsp#L300) — `POST` (action)
    - [`listByResourceGroup`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/iothub/resource-manager/Microsoft.Devices/IoTHub/IotHubDescription.tsp#L127) — `GET` (list)
    - [`listBySubscription`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/iothub/resource-manager/Microsoft.Devices/IoTHub/IotHubDescription.tsp#L137) — `GET` (list)
    - [`listJobs`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/iothub/resource-manager/Microsoft.Devices/IoTHub/IotHubDescription.tsp#L162) — `GET` (action)
    - [`listKeys`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/iothub/resource-manager/Microsoft.Devices/IoTHub/IotHubDescription.tsp#L253) — `POST` (action)
    - [`manualFailover`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/iothub/resource-manager/Microsoft.Devices/IoTHub/IotHubDescription.tsp#L312) — `POST` (action)
    - [`testAllRoutes`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/iothub/resource-manager/Microsoft.Devices/IoTHub/IotHubDescription.tsp#L227) — `POST` (action)
    - [`testRoute`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/iothub/resource-manager/Microsoft.Devices/IoTHub/IotHubDescription.tsp#L240) — `POST` (action)
    - [`update`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/iothub/resource-manager/Microsoft.Devices/IoTHub/IotHubDescription.tsp#L91) — `PATCH` (update)
