# lro-response-mismatch details

- Spec: `specification/keyvault/resource-manager/Microsoft.KeyVault/KeyVault`
- Source commit: `cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5`
- Status: `succeeded-findings`
- Rule: `@azure-tools/typespec-azure-resource-manager/lro-response-mismatch`
- Operation correlation: `semantic-operation-identity`
- [Aggregate report](../../../../../../documentation/typespec-arm-resource-data/Report_20261209_lro-response-mismatch/README.md)
- [Machine-readable diagnostics](diagnostics.json)

## Findings

### LRO-692688960C37A726

**Operation:** [`Microsoft.KeyVault.MhsmPrivateEndpointConnections.delete`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/keyvault/resource-manager/Microsoft.KeyVault/KeyVault/MhsmPrivateEndpointConnection.tsp#L87)<br>
**Location:** [`specification/keyvault/resource-manager/Microsoft.KeyVault/KeyVault/MhsmPrivateEndpointConnection.tsp:87:3`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/keyvault/resource-manager/Microsoft.KeyVault/KeyVault/MhsmPrivateEndpointConnection.tsp#L87)<br>
**HTTP:** `DELETE /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.KeyVault/managedHSMs/{name}/privateEndpointConnections/{privateEndpointConnectionName}`<br>
**Diagnostic (warning, mismatchedDeleteOperation):** The final result type of operation delete does not match the resource type. Please use standard Async templates or set the FinalResult type in the 202 response to void.<br>
**Correlation:** `matched`<br>
**Recommendation (align-lro-final-result):** Preserve the HTTP response contract and existing polling headers. Set the final result to `void` in the 202 LRO response metadata, preferably through the standard async template. For an existing location-header override, use `ArmLroLocationHeader<FinalResult = void>` within the existing `LroHeaders` expression; retain other header intersections. For a low-level response, configure the corresponding accepted/created response header metadata instead of adding an unsupported template argument. Confirm this matches the service's final polling payload, compare emitted OpenAPI and generated SDK poller results, and recompile. This is a suggested, not applied or service-validated, fix.

**Evidence:**

- Resolved LRO final result: `Microsoft.KeyVault.MhsmPrivateEndpointConnection`.
- HTTP responses: `200: Microsoft.KeyVault.MhsmPrivateEndpointConnection`, `202: void`, `204: void`, `*: Microsoft.KeyVault.CloudError`.
- Rule-expected result: `void`.

**Authored declaration:**

```tsp
/**
   * Deletes the specified private endpoint connection associated with the managed hsm pool.
   */
  #suppress "@azure-tools/typespec-azure-resource-manager/arm-delete-operation-response-codes" "FIXME: Update justification, follow aka.ms/tsp/conversion-fix for details"
  #suppress "@azure-tools/typespec-azure-resource-manager/no-response-body" "Existing DELETE 200 response body is retained for backward compatibility."
  delete is ArmResourceDeleteWithoutOkAsync<
    MhsmPrivateEndpointConnection,
    Response =
      | ArmResponse<MhsmPrivateEndpointConnection>
      | ArmDeleteAcceptedLroResponse<LroHeaders = ArmLroLocationHeader<FinalResult = MhsmPrivateEndpointConnection> &
          Azure.Core.Foundations.RetryAfterHeader>
      | ArmDeletedNoContentResponse,
    Error = CloudError
  >
```

**Correlated resource records and operations:**

- [`Microsoft.KeyVault/managedHSMs/privateEndpointConnections`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/keyvault/resource-manager/Microsoft.KeyVault/KeyVault/MhsmPrivateEndpointConnection.tsp#L14)
  - Scope: resource group scope
  - Resource instance path: `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.KeyVault/managedHSMs/{name}/privateEndpointConnections/{privateEndpointConnectionName}`
  - Operations:
    - [`delete`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/keyvault/resource-manager/Microsoft.KeyVault/KeyVault/MhsmPrivateEndpointConnection.tsp#L82) — `DELETE` (delete)
    - [`get`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/keyvault/resource-manager/Microsoft.KeyVault/KeyVault/MhsmPrivateEndpointConnection.tsp#L57) — `GET` (read)
    - [`listByResource`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/keyvault/resource-manager/Microsoft.KeyVault/KeyVault/MhsmPrivateEndpointConnection.tsp#L97) — `GET` (list)
    - [`put`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/keyvault/resource-manager/Microsoft.KeyVault/KeyVault/MhsmPrivateEndpointConnection.tsp#L65) — `PUT` (createOrUpdate)

### LRO-1B067CEA68A61EED

**Operation:** [`Microsoft.KeyVault.PrivateEndpointConnections.delete`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/keyvault/resource-manager/Microsoft.KeyVault/KeyVault/PrivateEndpointConnection.tsp#L82)<br>
**Location:** [`specification/keyvault/resource-manager/Microsoft.KeyVault/KeyVault/PrivateEndpointConnection.tsp:82:3`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/keyvault/resource-manager/Microsoft.KeyVault/KeyVault/PrivateEndpointConnection.tsp#L82)<br>
**HTTP:** `DELETE /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.KeyVault/vaults/{vaultName}/privateEndpointConnections/{privateEndpointConnectionName}`<br>
**Diagnostic (warning, mismatchedDeleteOperation):** The final result type of operation delete does not match the resource type. Please use standard Async templates or set the FinalResult type in the 202 response to void.<br>
**Correlation:** `matched`<br>
**Recommendation (align-lro-final-result):** Preserve the HTTP response contract and existing polling headers. Set the final result to `void` in the 202 LRO response metadata, preferably through the standard async template. For an existing location-header override, use `ArmLroLocationHeader<FinalResult = void>` within the existing `LroHeaders` expression; retain other header intersections. For a low-level response, configure the corresponding accepted/created response header metadata instead of adding an unsupported template argument. Confirm this matches the service's final polling payload, compare emitted OpenAPI and generated SDK poller results, and recompile. This is a suggested, not applied or service-validated, fix.

**Evidence:**

- Resolved LRO final result: `Microsoft.KeyVault.PrivateEndpointConnection`.
- HTTP responses: `200: Microsoft.KeyVault.PrivateEndpointConnection`, `202: void`, `204: void`, `*: Microsoft.KeyVault.CloudError`.
- Rule-expected result: `void`.

**Authored declaration:**

```tsp
/**
   * Deletes the specified private endpoint connection associated with the key vault.
   */
  #suppress "@azure-tools/typespec-azure-resource-manager/arm-delete-operation-response-codes" "FIXME: Update justification, follow aka.ms/tsp/conversion-fix for details"
  #suppress "@azure-tools/typespec-azure-resource-manager/no-response-body" "Existing DELETE 200 response body is retained for backward compatibility."
  delete is ArmResourceDeleteWithoutOkAsync<
    PrivateEndpointConnection,
    Response =
      | ArmResponse<PrivateEndpointConnection>
      | ArmDeleteAcceptedLroResponse<LroHeaders = ArmLroLocationHeader<FinalResult = PrivateEndpointConnection> &
          Azure.Core.Foundations.RetryAfterHeader>
      | ArmDeletedNoContentResponse,
    Error = CloudError
  >
```

**Correlated resource records and operations:**

- [`Microsoft.KeyVault/vaults/privateEndpointConnections`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/keyvault/resource-manager/Microsoft.KeyVault/KeyVault/PrivateEndpointConnection.tsp#L14)
  - Scope: resource group scope
  - Resource instance path: `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.KeyVault/vaults/{vaultName}/privateEndpointConnections/{privateEndpointConnectionName}`
  - Operations:
    - [`delete`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/keyvault/resource-manager/Microsoft.KeyVault/KeyVault/PrivateEndpointConnection.tsp#L77) — `DELETE` (delete)
    - [`get`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/keyvault/resource-manager/Microsoft.KeyVault/KeyVault/PrivateEndpointConnection.tsp#L51) — `GET` (read)
    - [`listByResource`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/keyvault/resource-manager/Microsoft.KeyVault/KeyVault/PrivateEndpointConnection.tsp#L92) — `GET` (list)
    - [`put`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/keyvault/resource-manager/Microsoft.KeyVault/KeyVault/PrivateEndpointConnection.tsp#L60) — `PUT` (createOrUpdate)
