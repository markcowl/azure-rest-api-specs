# lro-response-mismatch details

- Spec: `specification/securityinsights/resource-manager/Microsoft.SecurityInsights/SecurityInsights`
- Source commit: `cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5`
- Status: `succeeded-findings`
- Rule: `@azure-tools/typespec-azure-resource-manager/lro-response-mismatch`
- Operation correlation: `semantic-operation-identity`
- [Aggregate report](../../../../../../documentation/typespec-arm-resource-data/Report_20261209_lro-response-mismatch/README.md)
- [Machine-readable diagnostics](diagnostics.json)

## Findings

### LRO-0FF56E0CD1A73B8A

**Operation:** [`Microsoft.SecurityInsights.FileImports.delete`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/securityinsights/resource-manager/Microsoft.SecurityInsights/SecurityInsights/FileImport.tsp#L46)<br>
**Location:** [`specification/securityinsights/resource-manager/Microsoft.SecurityInsights/SecurityInsights/FileImport.tsp:46:3`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/securityinsights/resource-manager/Microsoft.SecurityInsights/SecurityInsights/FileImport.tsp#L46)<br>
**HTTP:** `DELETE /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.OperationalInsights/workspaces/{workspaceName}/providers/Microsoft.SecurityInsights/fileImports/{fileImportId}`<br>
**Diagnostic (warning, mismatchedDeleteOperation):** The final result type of operation delete does not match the resource type. Please use standard Async templates or set the FinalResult type in the 202 response to void.<br>
**Correlation:** `matched`<br>
**Recommendation (align-lro-final-result):** Preserve the HTTP response contract and existing polling headers. Set the final result to `void` in the 202 LRO response metadata, preferably through the standard async template. For an existing location-header override, use `ArmLroLocationHeader<FinalResult = void>` within the existing `LroHeaders` expression; retain other header intersections. For a low-level response, configure the corresponding accepted/created response header metadata instead of adding an unsupported template argument. Confirm this matches the service's final polling payload, compare emitted OpenAPI and generated SDK poller results, and recompile. This is a suggested, not applied or service-validated, fix.

**Evidence:**

- Resolved LRO final result: `Microsoft.SecurityInsights.FileImport`.
- HTTP responses: `202: Microsoft.SecurityInsights.FileImport`, `204: void`, `*: Azure.ResourceManager.CommonTypes.ErrorResponse`.
- Rule-expected result: `void`.

**Authored declaration:**

```tsp
/**
   * Delete the file import.
   */
  #suppress "@azure-tools/typespec-azure-resource-manager/no-response-body" "FIXME: Update justification, follow aka.ms/tsp/conversion-fix for details"
  #suppress "@azure-tools/typespec-azure-resource-manager/arm-delete-operation-response-codes" "FIXME: Update justification, follow aka.ms/tsp/conversion-fix for details"
  delete is Extension.DeleteWithoutOkAsync<
    workspaceExternalResource,
    FileImport,
    Response =
      | (ArmDeleteAcceptedLroResponse<LroHeaders = ArmLroLocationHeader<FinalResult = FileImport>> & {
          @bodyRoot
          _: FileImport;
        })
      | ArmDeletedNoContentResponse
  >
```

**Correlated resource records and operations:**

- [`Microsoft.SecurityInsights/fileImports`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/securityinsights/resource-manager/Microsoft.SecurityInsights/SecurityInsights/FileImport.tsp#L14)
  - Scope: resource group scope
  - Resource instance path: `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.OperationalInsights/workspaces/{workspaceName}/providers/Microsoft.SecurityInsights/fileImports/{fileImportId}`
  - Operations:
    - [`create`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/securityinsights/resource-manager/Microsoft.SecurityInsights/SecurityInsights/FileImport.tsp#L33) — `PUT` (createOrUpdate)
    - [`delete`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/securityinsights/resource-manager/Microsoft.SecurityInsights/SecurityInsights/FileImport.tsp#L41) — `DELETE` (delete)
    - [`get`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/securityinsights/resource-manager/Microsoft.SecurityInsights/SecurityInsights/FileImport.tsp#L28) — `GET` (read)
    - [`list`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/securityinsights/resource-manager/Microsoft.SecurityInsights/SecurityInsights/FileImport.tsp#L57) — `GET` (list)

### LRO-898F417D3D767604

**Operation:** [`Microsoft.SecurityInsights.Watchlists.delete`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/securityinsights/resource-manager/Microsoft.SecurityInsights/SecurityInsights/Watchlist.tsp#L54)<br>
**Location:** [`specification/securityinsights/resource-manager/Microsoft.SecurityInsights/SecurityInsights/Watchlist.tsp:54:3`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/securityinsights/resource-manager/Microsoft.SecurityInsights/SecurityInsights/Watchlist.tsp#L54)<br>
**HTTP:** `DELETE /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.OperationalInsights/workspaces/{workspaceName}/providers/Microsoft.SecurityInsights/watchlists/{watchlistAlias}`<br>
**Diagnostic (warning, mismatchedDeleteOperation):** The final result type of operation delete does not match the resource type. Please use standard Async templates or set the FinalResult type in the 202 response to void.<br>
**Correlation:** `matched`<br>
**Recommendation (align-lro-final-result):** Preserve the HTTP response contract and existing polling headers. Set the final result to `void` in the 202 LRO response metadata, preferably through the standard async template. For an existing location-header override, use `ArmLroLocationHeader<FinalResult = void>` within the existing `LroHeaders` expression; retain other header intersections. For a low-level response, configure the corresponding accepted/created response header metadata instead of adding an unsupported template argument. Confirm this matches the service's final polling payload, compare emitted OpenAPI and generated SDK poller results, and recompile. This is a suggested, not applied or service-validated, fix.

**Evidence:**

- Resolved LRO final result: `Microsoft.SecurityInsights.Watchlist`.
- HTTP responses: `202: void`, `204: void`, `*: Azure.ResourceManager.CommonTypes.ErrorResponse`.
- Rule-expected result: `void`.

**Authored declaration:**

```tsp
/**
   * Delete a watchlist.
   */
  #suppress "@azure-tools/typespec-azure-resource-manager/lro-location-header" "FIXME: Update justification, follow aka.ms/tsp/conversion-fix for details"
  @Azure.Core.useFinalStateVia("azure-async-operation")
  delete is Extension.DeleteWithoutOkAsync<
    OperationalInsights,
    Watchlist,
    LroHeaders = ArmCombinedLroHeaders<FinalResult = Watchlist>,
    Error = ErrorResponse
  >
```

**Correlated resource records and operations:**

- [`Microsoft.SecurityInsights/watchlists`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/securityinsights/resource-manager/Microsoft.SecurityInsights/SecurityInsights/Watchlist.tsp#L14)
  - Scope: resource group scope
  - Resource instance path: `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.OperationalInsights/workspaces/{workspaceName}/providers/Microsoft.SecurityInsights/watchlists/{watchlistAlias}`
  - Operations:
    - [`createOrUpdate`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/securityinsights/resource-manager/Microsoft.SecurityInsights/SecurityInsights/Watchlist.tsp#L39) — `PUT` (createOrUpdate)
    - [`delete`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/securityinsights/resource-manager/Microsoft.SecurityInsights/SecurityInsights/Watchlist.tsp#L49) — `DELETE` (delete)
    - [`get`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/securityinsights/resource-manager/Microsoft.SecurityInsights/SecurityInsights/Watchlist.tsp#L34) — `GET` (read)
    - [`list`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/securityinsights/resource-manager/Microsoft.SecurityInsights/SecurityInsights/Watchlist.tsp#L61) — `GET` (list)
