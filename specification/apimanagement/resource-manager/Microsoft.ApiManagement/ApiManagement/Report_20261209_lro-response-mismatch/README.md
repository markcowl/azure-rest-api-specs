# lro-response-mismatch details

- Spec: `specification/apimanagement/resource-manager/Microsoft.ApiManagement/ApiManagement`
- Source commit: `cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5`
- Status: `succeeded-findings`
- Rule: `@azure-tools/typespec-azure-resource-manager/lro-response-mismatch`
- Operation correlation: `semantic-operation-identity`
- [Aggregate report](../../../../../../documentation/typespec-arm-resource-data/Report_20261209_lro-response-mismatch/README.md)
- [Machine-readable diagnostics](diagnostics.json)

## Findings

### LRO-DF015BDCEC669660

**Operation:** [`Microsoft.ApiManagement.ApiManagementGatewayResources.delete`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/apimanagement/resource-manager/Microsoft.ApiManagement/ApiManagement/ApiManagementGatewayResource.tsp#L86)<br>
**Location:** [`specification/apimanagement/resource-manager/Microsoft.ApiManagement/ApiManagement/ApiManagementGatewayResource.tsp:86:3`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/apimanagement/resource-manager/Microsoft.ApiManagement/ApiManagement/ApiManagementGatewayResource.tsp#L86)<br>
**HTTP:** `DELETE /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ApiManagement/gateways/{gatewayName}`<br>
**Diagnostic (warning, mismatchedDeleteOperation):** The final result type of operation delete does not match the resource type. Please use standard Async templates or set the FinalResult type in the 202 response to void.<br>
**Correlation:** `matched`<br>
**Recommendation (align-lro-final-result):** Preserve the HTTP response contract and existing polling headers. Set the final result to `void` in the 202 LRO response metadata, preferably through the standard async template. For an existing location-header override, use `ArmLroLocationHeader<FinalResult = void>` within the existing `LroHeaders` expression; retain other header intersections. For a low-level response, configure the corresponding accepted/created response header metadata instead of adding an unsupported template argument. Confirm this matches the service's final polling payload, compare emitted OpenAPI and generated SDK poller results, and recompile. This is a suggested, not applied or service-validated, fix.

**Evidence:**

- Resolved LRO final result: `Microsoft.ApiManagement.ApiManagementGatewayResource`.
- HTTP responses: `202: Microsoft.ApiManagement.ApiManagementGatewayResource`, `204: void`, `*: Azure.ResourceManager.CommonTypes.ErrorResponse`.
- Rule-expected result: `void`.

**Authored declaration:**

```tsp
/**
   * Deletes an existing API Management gateway.
   */
  #suppress "@azure-tools/typespec-azure-resource-manager/no-response-body" "FIXME: Update justification, follow aka.ms/tsp/conversion-fix for details"
  #suppress "@azure-tools/typespec-azure-resource-manager/arm-delete-operation-response-codes" "FIXME: Update justification, follow aka.ms/tsp/conversion-fix for details"
  delete is ArmResourceDeleteWithoutOkAsync<
    ApiManagementGatewayResource,
    Response =
      | (ArmDeleteAcceptedLroResponse<LroHeaders = ArmLroLocationHeader<FinalResult = ApiManagementGatewayResource>> & {
          @bodyRoot
          _: ApiManagementGatewayResource;
        })
      | ArmDeletedNoContentResponse
  >
```

**Correlated resource records and operations:**

- [`Microsoft.ApiManagement/gateways`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/apimanagement/resource-manager/Microsoft.ApiManagement/ApiManagement/ApiManagementGatewayResource.tsp#L13)
  - Scope: resource group scope
  - Resource instance path: `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ApiManagement/gateways/{gatewayName}`
  - Operations:
    - [`createOrUpdate`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/apimanagement/resource-manager/Microsoft.ApiManagement/ApiManagement/ApiManagementGatewayResource.tsp#L63) — `PUT` (createOrUpdate)
    - [`delete`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/apimanagement/resource-manager/Microsoft.ApiManagement/ApiManagement/ApiManagementGatewayResource.tsp#L81) — `DELETE` (delete)
    - [`get`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/apimanagement/resource-manager/Microsoft.ApiManagement/ApiManagement/ApiManagementGatewayResource.tsp#L58) — `GET` (read)
    - [`list`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/apimanagement/resource-manager/Microsoft.ApiManagement/ApiManagement/ApiManagementGatewayResource.tsp#L105) — `GET` (list)
    - [`listAvailableSkus`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/apimanagement/resource-manager/Microsoft.ApiManagement/ApiManagement/ApiManagementGatewayResource.tsp#L114) — `GET` (action)
    - [`listByResourceGroup`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/apimanagement/resource-manager/Microsoft.ApiManagement/ApiManagement/ApiManagementGatewayResource.tsp#L96) — `GET` (list)
    - [`update`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/apimanagement/resource-manager/Microsoft.ApiManagement/ApiManagement/ApiManagementGatewayResource.tsp#L72) — `PATCH` (update)
