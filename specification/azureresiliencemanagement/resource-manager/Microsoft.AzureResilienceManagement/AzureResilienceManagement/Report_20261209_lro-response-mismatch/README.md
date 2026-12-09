# lro-response-mismatch details

- Spec: `specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement`
- Source commit: `cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5`
- Status: `succeeded-findings`
- Rule: `@azure-tools/typespec-azure-resource-manager/lro-response-mismatch`
- Operation correlation: `semantic-operation-identity`
- [Aggregate report](../../../../../../documentation/typespec-arm-resource-data/Report_20261209_lro-response-mismatch/README.md)
- [Machine-readable diagnostics](diagnostics.json)

## Findings

### LRO-E638118FB7115A38

**Operation:** [`Microsoft.AzureResilienceManagement.DrillsOld.addOrUpdateResourcesOld`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/drill.tsp#L138)<br>
**Location:** [`specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/drill.tsp:138:3`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/drill.tsp#L138)<br>
**HTTP:** `POST /providers/Microsoft.Management/serviceGroups/{serviceGroupName}/providers/Microsoft.AzureResilienceManagement/drills/{drillName}/addOrUpdateResourcesOld`<br>
**Diagnostic (warning, default):** The final result type of a long-running POST operation does not match the response. Specify the FinalResult in the LroHeaders parameter to match the response type. For example: 'LroHeaders = ArmLroLocationHeader<FinalResult = ResponseType>'.<br>
**Correlation:** `matched`<br>
**Recommendation (align-lro-final-result):** Preserve the HTTP response contract and existing polling headers. Set the final result to `Microsoft.AzureResilienceManagement.AddOrUpdateResourcesResponse` in the 202 LRO response metadata, preferably through the standard async template. For an existing location-header override, use `ArmLroLocationHeader<FinalResult = Microsoft.AzureResilienceManagement.AddOrUpdateResourcesResponse>` within the existing `LroHeaders` expression; retain other header intersections. For a low-level response, configure the corresponding accepted/created response header metadata instead of adding an unsupported template argument. Confirm this matches the service's final polling payload, compare emitted OpenAPI and generated SDK poller results, and recompile. This is a suggested, not applied or service-validated, fix.

**Evidence:**

- Resolved LRO final result: `void`.
- HTTP responses: `200: Microsoft.AzureResilienceManagement.AddOrUpdateResourcesResponse`, `202: void`, `*: Azure.ResourceManager.CommonTypes.ErrorResponse`.
- Rule-expected result: `Microsoft.AzureResilienceManagement.AddOrUpdateResourcesResponse`.

**Authored declaration:**

```tsp
#deprecated "API versions 2025-02-01-preview through 2026-08-31-preview are deprecated. Use 2026-09-30-preview or a later supported API version."
  @route(ServiceGroupRoute)
  @removed(Versions.v2026_04_01_preview)
  @renamedFrom(Versions.v2026_04_01_preview, "addOrUpdateResources")
  @sharedRoute
  @armResourceAction(Drill)
  @post
  @doc("This enables the user to include, exclude or update resources from their Drill. Deprecated: API versions 2025-02-01-preview through 2026-08-31-preview are deprecated. Use 2026-09-30-preview or a later supported API version.")
  @summary("Deprecated API version. Use 2026-09-30-preview or a later supported API version.")
  addOrUpdateResourcesOld is ArmResourceActionAsync<
    Drill,
    AddOrUpdateResourcesRequest,
    AddOrUpdateResourcesResponse,
    ServiceGroupAndRequestHeadersParameters,
    LroHeaders = ArmAsyncOperationHeader &
      ArmLroLocationHeader &
      Azure.Core.Foundations.RetryAfterHeader
  >
```

**Correlated resource records and operations:**

- [`Microsoft.AzureResilienceManagement/drills`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/models/drill/drill.models.tsp#L20)
  - Scope: tenant or provider scope
  - Resource instance path: `/providers/Microsoft.Management/serviceGroups/{serviceGroupName}/providers/Microsoft.AzureResilienceManagement/drills/{drillName}`
  - Operations:
    - [`addOrUpdateResources`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/drill.tsp#L148) — `POST` (action)
    - [`addOrUpdateResources`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/drill.tsp#L292) — `POST` (action)
    - [`addOrUpdateResourcesOld`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/drill.tsp#L129) — `POST` (action)
    - [`create`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/drill.tsp#L213) — `PUT` (createOrUpdate)
    - [`create`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/drill.tsp#L31) — `PUT` (createOrUpdate)
    - [`delete`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/drill.tsp#L233) — `DELETE` (delete)
    - [`delete`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/drill.tsp#L57) — `DELETE` (delete)
    - [`end`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/drill.tsp#L112) — `POST` (action)
    - [`end`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/drill.tsp#L277) — `POST` (action)
    - [`get`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/drill.tsp#L209) — `GET` (read)
    - [`get`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/drill.tsp#L24) — `GET` (read)
    - [`list`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/drill.tsp#L237) — `GET` (list)
    - [`list`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/drill.tsp#L64) — `GET` (list)
    - [`refreshReadinessState`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/drill.tsp#L167) — `POST` (action)
    - [`resyncReadinessCheck`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/drill.tsp#L186) — `POST` (action)
    - [`resyncReadinessCheck`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/drill.tsp#L308) — `POST` (action)
    - [`start`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/drill.tsp#L259) — `POST` (action)
    - [`start`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/drill.tsp#L92) — `POST` (action)
    - [`update`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/drill.tsp#L217) — `PATCH` (update)
    - [`update`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/drill.tsp#L38) — `PATCH` (update)
    - [`validateForExecution`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/drill.tsp#L241) — `POST` (action)
    - [`validateForExecution`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/drill.tsp#L71) — `POST` (action)

### LRO-26370FC8EE12EDD7

**Operation:** [`Microsoft.AzureResilienceManagement.Drills.update`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/drill.tsp#L221)<br>
**Location:** [`specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/drill.tsp:221:3`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/drill.tsp#L221)<br>
**HTTP:** `PATCH /providers/Microsoft.Management/serviceGroups/{serviceGroupName}/providers/Microsoft.AzureResilienceManagement/drills/{drillName}`<br>
**Diagnostic (warning, mismatchedPatchOperation):** The final result type of operation update does not match the resource type. Please use standard Async templates or set the FinalResult type in the 202 response.<br>
**Correlation:** `matched`<br>
**Recommendation (align-lro-final-result):** Preserve the HTTP response contract and existing polling headers. Set the final result to `Microsoft.AzureResilienceManagement.Drill` in the 202 LRO response metadata, preferably through the standard async template. For an existing location-header override, use `ArmLroLocationHeader<FinalResult = Microsoft.AzureResilienceManagement.Drill>` within the existing `LroHeaders` expression; retain other header intersections. For a low-level response, configure the corresponding accepted/created response header metadata instead of adding an unsupported template argument. Confirm this matches the service's final polling payload, compare emitted OpenAPI and generated SDK poller results, and recompile. This is a suggested, not applied or service-validated, fix.

**Evidence:**

- Resolved LRO final result: `void`.
- HTTP responses: `200: Microsoft.AzureResilienceManagement.Drill`, `202: void`, `*: Azure.ResourceManager.CommonTypes.ErrorResponse`.
- Rule-expected result: `Microsoft.AzureResilienceManagement.Drill`.

**Authored declaration:**

```tsp
#suppress "@typespec/http/deprecated-implicit-optionality" "Legacy implicit optionality - DO NOT COPY"
  @route(ServiceGroupRoute)
  @patch(#{ implicitOptionality: true })
  @sharedRoute
  update is ArmCustomPatchAsync<
    Drill,
    Azure.ResourceManager.Foundations.ResourceUpdateModel<
      Drill,
      DrillPatchProperties
    >,
    ServiceGroupParameters,
    LroHeaders = ArmAsyncOperationHeader &
      ArmLroLocationHeader &
      Azure.Core.Foundations.RetryAfterHeader
  >
```

**Correlated resource records and operations:**

- [`Microsoft.AzureResilienceManagement/drills`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/models/drill/drill.models.tsp#L20)
  - Scope: tenant or provider scope
  - Resource instance path: `/providers/Microsoft.Management/serviceGroups/{serviceGroupName}/providers/Microsoft.AzureResilienceManagement/drills/{drillName}`
  - Operations:
    - [`addOrUpdateResources`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/drill.tsp#L148) — `POST` (action)
    - [`addOrUpdateResources`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/drill.tsp#L292) — `POST` (action)
    - [`addOrUpdateResourcesOld`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/drill.tsp#L129) — `POST` (action)
    - [`create`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/drill.tsp#L213) — `PUT` (createOrUpdate)
    - [`create`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/drill.tsp#L31) — `PUT` (createOrUpdate)
    - [`delete`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/drill.tsp#L233) — `DELETE` (delete)
    - [`delete`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/drill.tsp#L57) — `DELETE` (delete)
    - [`end`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/drill.tsp#L112) — `POST` (action)
    - [`end`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/drill.tsp#L277) — `POST` (action)
    - [`get`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/drill.tsp#L209) — `GET` (read)
    - [`get`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/drill.tsp#L24) — `GET` (read)
    - [`list`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/drill.tsp#L237) — `GET` (list)
    - [`list`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/drill.tsp#L64) — `GET` (list)
    - [`refreshReadinessState`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/drill.tsp#L167) — `POST` (action)
    - [`resyncReadinessCheck`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/drill.tsp#L186) — `POST` (action)
    - [`resyncReadinessCheck`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/drill.tsp#L308) — `POST` (action)
    - [`start`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/drill.tsp#L259) — `POST` (action)
    - [`start`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/drill.tsp#L92) — `POST` (action)
    - [`update`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/drill.tsp#L217) — `PATCH` (update)
    - [`update`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/drill.tsp#L38) — `PATCH` (update)
    - [`validateForExecution`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/drill.tsp#L241) — `POST` (action)
    - [`validateForExecution`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/drill.tsp#L71) — `POST` (action)

### LRO-11D3D967CFCC4BC3

**Operation:** [`Microsoft.AzureResilienceManagement.Drills.validateForExecution`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/drill.tsp#L249)<br>
**Location:** [`specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/drill.tsp:249:3`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/drill.tsp#L249)<br>
**HTTP:** `POST /providers/Microsoft.Management/serviceGroups/{serviceGroupName}/providers/Microsoft.AzureResilienceManagement/drills/{drillName}/validateForExecution`<br>
**Diagnostic (warning, default):** The final result type of a long-running POST operation does not match the response. Specify the FinalResult in the LroHeaders parameter to match the response type. For example: 'LroHeaders = ArmLroLocationHeader<FinalResult = ResponseType>'.<br>
**Correlation:** `matched`<br>
**Recommendation (align-lro-final-result):** Preserve the HTTP response contract and existing polling headers. Set the final result to `Microsoft.AzureResilienceManagement.ValidateForExecutionResponse` in the 202 LRO response metadata, preferably through the standard async template. For an existing location-header override, use `ArmLroLocationHeader<FinalResult = Microsoft.AzureResilienceManagement.ValidateForExecutionResponse>` within the existing `LroHeaders` expression; retain other header intersections. For a low-level response, configure the corresponding accepted/created response header metadata instead of adding an unsupported template argument. Confirm this matches the service's final polling payload, compare emitted OpenAPI and generated SDK poller results, and recompile. This is a suggested, not applied or service-validated, fix.

**Evidence:**

- Resolved LRO final result: `void`.
- HTTP responses: `200: Microsoft.AzureResilienceManagement.ValidateForExecutionResponse`, `202: void`, `*: Azure.ResourceManager.CommonTypes.ErrorResponse`.
- Rule-expected result: `Microsoft.AzureResilienceManagement.ValidateForExecutionResponse`.

**Authored declaration:**

```tsp
/**
  POST Actions
  */
  @route(ServiceGroupRoute)
  @armResourceAction(Drill)
  @post
  @doc("This returns eligible resource to be faulted or failed over.")
  @sharedRoute
  validateForExecution is ArmResourceActionAsync<
    Drill,
    ValidateForExecutionRequest,
    ValidateForExecutionResponse,
    ServiceGroupAndRequestHeadersParameters,
    LroHeaders = ArmAsyncOperationHeader &
      ArmLroLocationHeader &
      Azure.Core.Foundations.RetryAfterHeader
  >
```

**Correlated resource records and operations:**

- [`Microsoft.AzureResilienceManagement/drills`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/models/drill/drill.models.tsp#L20)
  - Scope: tenant or provider scope
  - Resource instance path: `/providers/Microsoft.Management/serviceGroups/{serviceGroupName}/providers/Microsoft.AzureResilienceManagement/drills/{drillName}`
  - Operations:
    - [`addOrUpdateResources`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/drill.tsp#L148) — `POST` (action)
    - [`addOrUpdateResources`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/drill.tsp#L292) — `POST` (action)
    - [`addOrUpdateResourcesOld`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/drill.tsp#L129) — `POST` (action)
    - [`create`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/drill.tsp#L213) — `PUT` (createOrUpdate)
    - [`create`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/drill.tsp#L31) — `PUT` (createOrUpdate)
    - [`delete`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/drill.tsp#L233) — `DELETE` (delete)
    - [`delete`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/drill.tsp#L57) — `DELETE` (delete)
    - [`end`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/drill.tsp#L112) — `POST` (action)
    - [`end`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/drill.tsp#L277) — `POST` (action)
    - [`get`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/drill.tsp#L209) — `GET` (read)
    - [`get`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/drill.tsp#L24) — `GET` (read)
    - [`list`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/drill.tsp#L237) — `GET` (list)
    - [`list`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/drill.tsp#L64) — `GET` (list)
    - [`refreshReadinessState`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/drill.tsp#L167) — `POST` (action)
    - [`resyncReadinessCheck`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/drill.tsp#L186) — `POST` (action)
    - [`resyncReadinessCheck`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/drill.tsp#L308) — `POST` (action)
    - [`start`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/drill.tsp#L259) — `POST` (action)
    - [`start`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/drill.tsp#L92) — `POST` (action)
    - [`update`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/drill.tsp#L217) — `PATCH` (update)
    - [`update`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/drill.tsp#L38) — `PATCH` (update)
    - [`validateForExecution`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/drill.tsp#L241) — `POST` (action)
    - [`validateForExecution`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/drill.tsp#L71) — `POST` (action)

### LRO-DD9E0E0FBBDDE7C6

**Operation:** [`Microsoft.AzureResilienceManagement.Drills.start`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/drill.tsp#L267)<br>
**Location:** [`specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/drill.tsp:267:3`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/drill.tsp#L267)<br>
**HTTP:** `POST /providers/Microsoft.Management/serviceGroups/{serviceGroupName}/providers/Microsoft.AzureResilienceManagement/drills/{drillName}/start`<br>
**Diagnostic (warning, default):** The final result type of a long-running POST operation does not match the response. Specify the FinalResult in the LroHeaders parameter to match the response type. For example: 'LroHeaders = ArmLroLocationHeader<FinalResult = ResponseType>'.<br>
**Correlation:** `matched`<br>
**Recommendation (align-lro-final-result):** Preserve the HTTP response contract and existing polling headers. Set the final result to `Microsoft.AzureResilienceManagement.DrillActionResponse` in the 202 LRO response metadata, preferably through the standard async template. For an existing location-header override, use `ArmLroLocationHeader<FinalResult = Microsoft.AzureResilienceManagement.DrillActionResponse>` within the existing `LroHeaders` expression; retain other header intersections. For a low-level response, configure the corresponding accepted/created response header metadata instead of adding an unsupported template argument. Confirm this matches the service's final polling payload, compare emitted OpenAPI and generated SDK poller results, and recompile. This is a suggested, not applied or service-validated, fix.

**Evidence:**

- Resolved LRO final result: `void`.
- HTTP responses: `200: Microsoft.AzureResilienceManagement.DrillActionResponse`, `202: void`, `*: Azure.ResourceManager.CommonTypes.ErrorResponse`.
- Rule-expected result: `Microsoft.AzureResilienceManagement.DrillActionResponse`.

**Authored declaration:**

```tsp
/**
  POST Actions
  */
  @route(ServiceGroupRoute)
  @armResourceAction(Drill)
  @post
  @doc("This starts a new running instance of the Drill.")
  @sharedRoute
  start is ArmResourceActionAsync<
    Drill,
    DrillStartRequest,
    DrillActionResponse,
    ServiceGroupAndRequestHeadersParameters,
    LroHeaders = ArmAsyncOperationHeader &
      ArmLroLocationHeader &
      Azure.Core.Foundations.RetryAfterHeader
  >
```

**Correlated resource records and operations:**

- [`Microsoft.AzureResilienceManagement/drills`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/models/drill/drill.models.tsp#L20)
  - Scope: tenant or provider scope
  - Resource instance path: `/providers/Microsoft.Management/serviceGroups/{serviceGroupName}/providers/Microsoft.AzureResilienceManagement/drills/{drillName}`
  - Operations:
    - [`addOrUpdateResources`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/drill.tsp#L148) — `POST` (action)
    - [`addOrUpdateResources`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/drill.tsp#L292) — `POST` (action)
    - [`addOrUpdateResourcesOld`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/drill.tsp#L129) — `POST` (action)
    - [`create`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/drill.tsp#L213) — `PUT` (createOrUpdate)
    - [`create`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/drill.tsp#L31) — `PUT` (createOrUpdate)
    - [`delete`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/drill.tsp#L233) — `DELETE` (delete)
    - [`delete`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/drill.tsp#L57) — `DELETE` (delete)
    - [`end`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/drill.tsp#L112) — `POST` (action)
    - [`end`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/drill.tsp#L277) — `POST` (action)
    - [`get`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/drill.tsp#L209) — `GET` (read)
    - [`get`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/drill.tsp#L24) — `GET` (read)
    - [`list`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/drill.tsp#L237) — `GET` (list)
    - [`list`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/drill.tsp#L64) — `GET` (list)
    - [`refreshReadinessState`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/drill.tsp#L167) — `POST` (action)
    - [`resyncReadinessCheck`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/drill.tsp#L186) — `POST` (action)
    - [`resyncReadinessCheck`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/drill.tsp#L308) — `POST` (action)
    - [`start`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/drill.tsp#L259) — `POST` (action)
    - [`start`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/drill.tsp#L92) — `POST` (action)
    - [`update`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/drill.tsp#L217) — `PATCH` (update)
    - [`update`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/drill.tsp#L38) — `PATCH` (update)
    - [`validateForExecution`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/drill.tsp#L241) — `POST` (action)
    - [`validateForExecution`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/drill.tsp#L71) — `POST` (action)

### LRO-8AE4B76DD09B79A7

**Operation:** [`Microsoft.AzureResilienceManagement.Drills.end`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/drill.tsp#L282)<br>
**Location:** [`specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/drill.tsp:282:3`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/drill.tsp#L282)<br>
**HTTP:** `POST /providers/Microsoft.Management/serviceGroups/{serviceGroupName}/providers/Microsoft.AzureResilienceManagement/drills/{drillName}/end`<br>
**Diagnostic (warning, default):** The final result type of a long-running POST operation does not match the response. Specify the FinalResult in the LroHeaders parameter to match the response type. For example: 'LroHeaders = ArmLroLocationHeader<FinalResult = ResponseType>'.<br>
**Correlation:** `matched`<br>
**Recommendation (align-lro-final-result):** Preserve the HTTP response contract and existing polling headers. Set the final result to `Microsoft.AzureResilienceManagement.DrillActionResponse` in the 202 LRO response metadata, preferably through the standard async template. For an existing location-header override, use `ArmLroLocationHeader<FinalResult = Microsoft.AzureResilienceManagement.DrillActionResponse>` within the existing `LroHeaders` expression; retain other header intersections. For a low-level response, configure the corresponding accepted/created response header metadata instead of adding an unsupported template argument. Confirm this matches the service's final polling payload, compare emitted OpenAPI and generated SDK poller results, and recompile. This is a suggested, not applied or service-validated, fix.

**Evidence:**

- Resolved LRO final result: `void`.
- HTTP responses: `200: Microsoft.AzureResilienceManagement.DrillActionResponse`, `202: void`, `*: Azure.ResourceManager.CommonTypes.ErrorResponse`.
- Rule-expected result: `Microsoft.AzureResilienceManagement.DrillActionResponse`.

**Authored declaration:**

```tsp
@route(ServiceGroupRoute)
  @armResourceAction(Drill)
  @post
  @doc("This ends the currently running instance of the Drill.")
  @sharedRoute
  end is ArmResourceActionAsync<
    Drill,
    DrillEndRequest,
    DrillActionResponse,
    ServiceGroupAndRequestHeadersParameters,
    LroHeaders = ArmAsyncOperationHeader &
      ArmLroLocationHeader &
      Azure.Core.Foundations.RetryAfterHeader
  >
```

**Correlated resource records and operations:**

- [`Microsoft.AzureResilienceManagement/drills`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/models/drill/drill.models.tsp#L20)
  - Scope: tenant or provider scope
  - Resource instance path: `/providers/Microsoft.Management/serviceGroups/{serviceGroupName}/providers/Microsoft.AzureResilienceManagement/drills/{drillName}`
  - Operations:
    - [`addOrUpdateResources`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/drill.tsp#L148) — `POST` (action)
    - [`addOrUpdateResources`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/drill.tsp#L292) — `POST` (action)
    - [`addOrUpdateResourcesOld`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/drill.tsp#L129) — `POST` (action)
    - [`create`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/drill.tsp#L213) — `PUT` (createOrUpdate)
    - [`create`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/drill.tsp#L31) — `PUT` (createOrUpdate)
    - [`delete`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/drill.tsp#L233) — `DELETE` (delete)
    - [`delete`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/drill.tsp#L57) — `DELETE` (delete)
    - [`end`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/drill.tsp#L112) — `POST` (action)
    - [`end`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/drill.tsp#L277) — `POST` (action)
    - [`get`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/drill.tsp#L209) — `GET` (read)
    - [`get`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/drill.tsp#L24) — `GET` (read)
    - [`list`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/drill.tsp#L237) — `GET` (list)
    - [`list`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/drill.tsp#L64) — `GET` (list)
    - [`refreshReadinessState`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/drill.tsp#L167) — `POST` (action)
    - [`resyncReadinessCheck`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/drill.tsp#L186) — `POST` (action)
    - [`resyncReadinessCheck`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/drill.tsp#L308) — `POST` (action)
    - [`start`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/drill.tsp#L259) — `POST` (action)
    - [`start`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/drill.tsp#L92) — `POST` (action)
    - [`update`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/drill.tsp#L217) — `PATCH` (update)
    - [`update`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/drill.tsp#L38) — `PATCH` (update)
    - [`validateForExecution`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/drill.tsp#L241) — `POST` (action)
    - [`validateForExecution`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/drill.tsp#L71) — `POST` (action)

### LRO-D404F671302F7952

**Operation:** [`Microsoft.AzureResilienceManagement.DrillRunsOld.failOverOld`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/drillRun.tsp#L52)<br>
**Location:** [`specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/drillRun.tsp:52:3`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/drillRun.tsp#L52)<br>
**HTTP:** `POST /providers/Microsoft.Management/serviceGroups/{serviceGroupName}/providers/Microsoft.AzureResilienceManagement/drills/{drillName}/drillRuns/{drillRunName}/failOverOld`<br>
**Diagnostic (warning, default):** The final result type of a long-running POST operation does not match the response. Specify the FinalResult in the LroHeaders parameter to match the response type. For example: 'LroHeaders = ArmLroLocationHeader<FinalResult = ResponseType>'.<br>
**Correlation:** `matched`<br>
**Recommendation (align-lro-final-result):** Preserve the HTTP response contract and existing polling headers. Set the final result to `Microsoft.AzureResilienceManagement.DrillRunActionResponse` in the 202 LRO response metadata, preferably through the standard async template. For an existing location-header override, use `ArmLroLocationHeader<FinalResult = Microsoft.AzureResilienceManagement.DrillRunActionResponse>` within the existing `LroHeaders` expression; retain other header intersections. For a low-level response, configure the corresponding accepted/created response header metadata instead of adding an unsupported template argument. Confirm this matches the service's final polling payload, compare emitted OpenAPI and generated SDK poller results, and recompile. This is a suggested, not applied or service-validated, fix.

**Evidence:**

- Resolved LRO final result: `void`.
- HTTP responses: `200: Microsoft.AzureResilienceManagement.DrillRunActionResponse`, `202: void`, `*: Azure.ResourceManager.CommonTypes.ErrorResponse`.
- Rule-expected result: `Microsoft.AzureResilienceManagement.DrillRunActionResponse`.

**Authored declaration:**

```tsp
/**
  POST Actions
  */
  #deprecated "API versions 2025-02-01-preview through 2026-08-31-preview are deprecated. Use 2026-09-30-preview or a later supported API version."
  @route(ServiceGroupRoute)
  @removed(Versions.v2026_06_01_preview)
  @renamedFrom(Versions.v2026_06_01_preview, "failOver")
  @sharedRoute
  @armResourceAction(DrillRun)
  @post
  @doc("This initiates a new Failover operation on this Drill Run. Deprecated: API versions 2025-02-01-preview through 2026-08-31-preview are deprecated. Use 2026-09-30-preview or a later supported API version.")
  @summary("Deprecated API version. Use 2026-09-30-preview or a later supported API version.")
  failOverOld is ArmResourceActionAsync<
    DrillRun,
    DrillRunFailoverRequest,
    DrillRunActionResponse,
    ServiceGroupAndRequestHeadersParameters,
    LroHeaders = ArmAsyncOperationHeader &
      ArmLroLocationHeader &
      Azure.Core.Foundations.RetryAfterHeader
  >
```

**Correlated resource records and operations:**

- [`Microsoft.AzureResilienceManagement/drills/drillRuns`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/models/drill/drillRun.models.tsp#L22)
  - Scope: tenant or provider scope
  - Resource instance path: `/providers/Microsoft.Management/serviceGroups/{serviceGroupName}/providers/Microsoft.AzureResilienceManagement/drills/{drillName}/drillRuns/{drillRunName}`
  - Operations:
    - [`addNotes`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/drillRun.tsp#L155) — `POST` (action)
    - [`addNotes`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/drillRun.tsp#L288) — `POST` (action)
    - [`failOver`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/drillRun.tsp#L256) — `POST` (action)
    - [`failOver`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/drillRun.tsp#L62) — `POST` (action)
    - [`failOverOld`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/drillRun.tsp#L40) — `POST` (action)
    - [`generateReport`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/drillRun.tsp#L206) — `POST` (action)
    - [`generateReport`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/drillRun.tsp#L333) — `POST` (action)
    - [`get`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/drillRun.tsp#L248) — `GET` (read)
    - [`get`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/drillRun.tsp#L26) — `GET` (read)
    - [`list`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/drillRun.tsp#L252) — `GET` (list)
    - [`list`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/drillRun.tsp#L33) — `GET` (list)
    - [`listReportDownloadUrl`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/drillRun.tsp#L224) — `POST` (action)
    - [`listReportDownloadUrl`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/drillRun.tsp#L348) — `POST` (action)
    - [`markAsComplete`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/drillRun.tsp#L189) — `POST` (action)
    - [`markAsComplete`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/drillRun.tsp#L318) — `POST` (action)
    - [`reprotect`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/drillRun.tsp#L136) — `POST` (action)
    - [`reprotect`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/drillRun.tsp#L272) — `POST` (action)
    - [`reprotectOld`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/drillRun.tsp#L117) — `POST` (action)
    - [`resume`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/drillRun.tsp#L172) — `POST` (action)
    - [`resume`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/drillRun.tsp#L303) — `POST` (action)
    - [`testFailOver`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/drillRun.tsp#L81) — `POST` (action)
    - [`testFailOverCleanup`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/drillRun.tsp#L99) — `POST` (action)

### LRO-81A9B888DC0B5ADB

**Operation:** [`Microsoft.AzureResilienceManagement.DrillRunsOld.testFailOver`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/drillRun.tsp#L89)<br>
**Location:** [`specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/drillRun.tsp:89:3`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/drillRun.tsp#L89)<br>
**HTTP:** `POST /providers/Microsoft.Management/serviceGroups/{serviceGroupName}/providers/Microsoft.AzureResilienceManagement/drills/{drillName}/drillRuns/{drillRunName}/testFailOver`<br>
**Diagnostic (warning, default):** The final result type of a long-running POST operation does not match the response. Specify the FinalResult in the LroHeaders parameter to match the response type. For example: 'LroHeaders = ArmLroLocationHeader<FinalResult = ResponseType>'.<br>
**Correlation:** `matched`<br>
**Recommendation (align-lro-final-result):** Preserve the HTTP response contract and existing polling headers. Set the final result to `Microsoft.AzureResilienceManagement.DrillRunActionResponse` in the 202 LRO response metadata, preferably through the standard async template. For an existing location-header override, use `ArmLroLocationHeader<FinalResult = Microsoft.AzureResilienceManagement.DrillRunActionResponse>` within the existing `LroHeaders` expression; retain other header intersections. For a low-level response, configure the corresponding accepted/created response header metadata instead of adding an unsupported template argument. Confirm this matches the service's final polling payload, compare emitted OpenAPI and generated SDK poller results, and recompile. This is a suggested, not applied or service-validated, fix.

**Evidence:**

- Resolved LRO final result: `void`.
- HTTP responses: `200: Microsoft.AzureResilienceManagement.DrillRunActionResponse`, `202: void`, `*: Azure.ResourceManager.CommonTypes.ErrorResponse`.
- Rule-expected result: `Microsoft.AzureResilienceManagement.DrillRunActionResponse`.

**Authored declaration:**

```tsp
#deprecated "The testFailOver operation is deprecated and has no direct replacement in 2026-09-30-preview. Clients must stop calling this operation."
  @route(ServiceGroupRoute)
  @removed(Versions.v2026_04_01_preview)
  @armResourceAction(DrillRun)
  @post
  @doc("This initiates a new Test-Failover operation on this Drill Run. Deprecated: The testFailOver operation is deprecated and has no direct replacement in 2026-09-30-preview. Clients must stop calling this operation.")
  @summary("Deprecated with no direct replacement in 2026-09-30-preview.")
  @sharedRoute
  testFailOver is ArmResourceActionAsync<
    DrillRun,
    DrillRunTestFailoverRequest,
    DrillRunActionResponse,
    ServiceGroupAndRequestHeadersParameters,
    LroHeaders = ArmAsyncOperationHeader &
      ArmLroLocationHeader &
      Azure.Core.Foundations.RetryAfterHeader
  >
```

**Correlated resource records and operations:**

- [`Microsoft.AzureResilienceManagement/drills/drillRuns`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/models/drill/drillRun.models.tsp#L22)
  - Scope: tenant or provider scope
  - Resource instance path: `/providers/Microsoft.Management/serviceGroups/{serviceGroupName}/providers/Microsoft.AzureResilienceManagement/drills/{drillName}/drillRuns/{drillRunName}`
  - Operations:
    - [`addNotes`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/drillRun.tsp#L155) — `POST` (action)
    - [`addNotes`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/drillRun.tsp#L288) — `POST` (action)
    - [`failOver`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/drillRun.tsp#L256) — `POST` (action)
    - [`failOver`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/drillRun.tsp#L62) — `POST` (action)
    - [`failOverOld`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/drillRun.tsp#L40) — `POST` (action)
    - [`generateReport`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/drillRun.tsp#L206) — `POST` (action)
    - [`generateReport`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/drillRun.tsp#L333) — `POST` (action)
    - [`get`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/drillRun.tsp#L248) — `GET` (read)
    - [`get`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/drillRun.tsp#L26) — `GET` (read)
    - [`list`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/drillRun.tsp#L252) — `GET` (list)
    - [`list`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/drillRun.tsp#L33) — `GET` (list)
    - [`listReportDownloadUrl`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/drillRun.tsp#L224) — `POST` (action)
    - [`listReportDownloadUrl`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/drillRun.tsp#L348) — `POST` (action)
    - [`markAsComplete`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/drillRun.tsp#L189) — `POST` (action)
    - [`markAsComplete`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/drillRun.tsp#L318) — `POST` (action)
    - [`reprotect`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/drillRun.tsp#L136) — `POST` (action)
    - [`reprotect`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/drillRun.tsp#L272) — `POST` (action)
    - [`reprotectOld`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/drillRun.tsp#L117) — `POST` (action)
    - [`resume`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/drillRun.tsp#L172) — `POST` (action)
    - [`resume`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/drillRun.tsp#L303) — `POST` (action)
    - [`testFailOver`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/drillRun.tsp#L81) — `POST` (action)
    - [`testFailOverCleanup`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/drillRun.tsp#L99) — `POST` (action)

### LRO-3A98E874F1105965

**Operation:** [`Microsoft.AzureResilienceManagement.DrillRunsOld.testFailOverCleanup`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/drillRun.tsp#L107)<br>
**Location:** [`specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/drillRun.tsp:107:3`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/drillRun.tsp#L107)<br>
**HTTP:** `POST /providers/Microsoft.Management/serviceGroups/{serviceGroupName}/providers/Microsoft.AzureResilienceManagement/drills/{drillName}/drillRuns/{drillRunName}/testFailOverCleanup`<br>
**Diagnostic (warning, default):** The final result type of a long-running POST operation does not match the response. Specify the FinalResult in the LroHeaders parameter to match the response type. For example: 'LroHeaders = ArmLroLocationHeader<FinalResult = ResponseType>'.<br>
**Correlation:** `matched`<br>
**Recommendation (align-lro-final-result):** Preserve the HTTP response contract and existing polling headers. Set the final result to `Microsoft.AzureResilienceManagement.DrillRunActionResponse` in the 202 LRO response metadata, preferably through the standard async template. For an existing location-header override, use `ArmLroLocationHeader<FinalResult = Microsoft.AzureResilienceManagement.DrillRunActionResponse>` within the existing `LroHeaders` expression; retain other header intersections. For a low-level response, configure the corresponding accepted/created response header metadata instead of adding an unsupported template argument. Confirm this matches the service's final polling payload, compare emitted OpenAPI and generated SDK poller results, and recompile. This is a suggested, not applied or service-validated, fix.

**Evidence:**

- Resolved LRO final result: `void`.
- HTTP responses: `200: Microsoft.AzureResilienceManagement.DrillRunActionResponse`, `202: void`, `*: Azure.ResourceManager.CommonTypes.ErrorResponse`.
- Rule-expected result: `Microsoft.AzureResilienceManagement.DrillRunActionResponse`.

**Authored declaration:**

```tsp
#deprecated "The testFailOverCleanup operation is deprecated and has no direct replacement in 2026-09-30-preview. Clients must stop calling this operation."
  @route(ServiceGroupRoute)
  @removed(Versions.v2026_04_01_preview)
  @armResourceAction(DrillRun)
  @post
  @doc("This initiates a new Test-Failover Cleanup operation on this Drill Run. Deprecated: The testFailOverCleanup operation is deprecated and has no direct replacement in 2026-09-30-preview. Clients must stop calling this operation.")
  @summary("Deprecated with no direct replacement in 2026-09-30-preview.")
  @sharedRoute
  testFailOverCleanup is ArmResourceActionAsync<
    DrillRun,
    DrillRunTestFailoverCleanupRequest,
    DrillRunActionResponse,
    ServiceGroupAndRequestHeadersParameters,
    LroHeaders = ArmAsyncOperationHeader &
      ArmLroLocationHeader &
      Azure.Core.Foundations.RetryAfterHeader
  >
```

**Correlated resource records and operations:**

- [`Microsoft.AzureResilienceManagement/drills/drillRuns`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/models/drill/drillRun.models.tsp#L22)
  - Scope: tenant or provider scope
  - Resource instance path: `/providers/Microsoft.Management/serviceGroups/{serviceGroupName}/providers/Microsoft.AzureResilienceManagement/drills/{drillName}/drillRuns/{drillRunName}`
  - Operations:
    - [`addNotes`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/drillRun.tsp#L155) — `POST` (action)
    - [`addNotes`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/drillRun.tsp#L288) — `POST` (action)
    - [`failOver`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/drillRun.tsp#L256) — `POST` (action)
    - [`failOver`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/drillRun.tsp#L62) — `POST` (action)
    - [`failOverOld`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/drillRun.tsp#L40) — `POST` (action)
    - [`generateReport`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/drillRun.tsp#L206) — `POST` (action)
    - [`generateReport`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/drillRun.tsp#L333) — `POST` (action)
    - [`get`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/drillRun.tsp#L248) — `GET` (read)
    - [`get`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/drillRun.tsp#L26) — `GET` (read)
    - [`list`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/drillRun.tsp#L252) — `GET` (list)
    - [`list`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/drillRun.tsp#L33) — `GET` (list)
    - [`listReportDownloadUrl`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/drillRun.tsp#L224) — `POST` (action)
    - [`listReportDownloadUrl`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/drillRun.tsp#L348) — `POST` (action)
    - [`markAsComplete`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/drillRun.tsp#L189) — `POST` (action)
    - [`markAsComplete`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/drillRun.tsp#L318) — `POST` (action)
    - [`reprotect`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/drillRun.tsp#L136) — `POST` (action)
    - [`reprotect`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/drillRun.tsp#L272) — `POST` (action)
    - [`reprotectOld`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/drillRun.tsp#L117) — `POST` (action)
    - [`resume`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/drillRun.tsp#L172) — `POST` (action)
    - [`resume`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/drillRun.tsp#L303) — `POST` (action)
    - [`testFailOver`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/drillRun.tsp#L81) — `POST` (action)
    - [`testFailOverCleanup`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/drillRun.tsp#L99) — `POST` (action)

### LRO-51B32E4EED4ECB48

**Operation:** [`Microsoft.AzureResilienceManagement.DrillRunsOld.reprotectOld`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/drillRun.tsp#L126)<br>
**Location:** [`specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/drillRun.tsp:126:3`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/drillRun.tsp#L126)<br>
**HTTP:** `POST /providers/Microsoft.Management/serviceGroups/{serviceGroupName}/providers/Microsoft.AzureResilienceManagement/drills/{drillName}/drillRuns/{drillRunName}/reprotectOld`<br>
**Diagnostic (warning, default):** The final result type of a long-running POST operation does not match the response. Specify the FinalResult in the LroHeaders parameter to match the response type. For example: 'LroHeaders = ArmLroLocationHeader<FinalResult = ResponseType>'.<br>
**Correlation:** `matched`<br>
**Recommendation (align-lro-final-result):** Preserve the HTTP response contract and existing polling headers. Set the final result to `Microsoft.AzureResilienceManagement.DrillRunActionResponse` in the 202 LRO response metadata, preferably through the standard async template. For an existing location-header override, use `ArmLroLocationHeader<FinalResult = Microsoft.AzureResilienceManagement.DrillRunActionResponse>` within the existing `LroHeaders` expression; retain other header intersections. For a low-level response, configure the corresponding accepted/created response header metadata instead of adding an unsupported template argument. Confirm this matches the service's final polling payload, compare emitted OpenAPI and generated SDK poller results, and recompile. This is a suggested, not applied or service-validated, fix.

**Evidence:**

- Resolved LRO final result: `void`.
- HTTP responses: `200: Microsoft.AzureResilienceManagement.DrillRunActionResponse`, `202: void`, `*: Azure.ResourceManager.CommonTypes.ErrorResponse`.
- Rule-expected result: `Microsoft.AzureResilienceManagement.DrillRunActionResponse`.

**Authored declaration:**

```tsp
#deprecated "API versions 2025-02-01-preview through 2026-08-31-preview are deprecated. Use 2026-09-30-preview or a later supported API version."
  @route(ServiceGroupRoute)
  @removed(Versions.v2026_06_01_preview)
  @renamedFrom(Versions.v2026_06_01_preview, "reprotect")
  @sharedRoute
  @armResourceAction(DrillRun)
  @post
  @doc("This initiates a new Reprotect operation on this Drill Run. Deprecated: API versions 2025-02-01-preview through 2026-08-31-preview are deprecated. Use 2026-09-30-preview or a later supported API version.")
  @summary("Deprecated API version. Use 2026-09-30-preview or a later supported API version.")
  reprotectOld is ArmResourceActionAsync<
    DrillRun,
    void,
    DrillRunActionResponse,
    ServiceGroupAndRequestHeadersParameters,
    LroHeaders = ArmAsyncOperationHeader &
      ArmLroLocationHeader &
      Azure.Core.Foundations.RetryAfterHeader
  >
```

**Correlated resource records and operations:**

- [`Microsoft.AzureResilienceManagement/drills/drillRuns`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/models/drill/drillRun.models.tsp#L22)
  - Scope: tenant or provider scope
  - Resource instance path: `/providers/Microsoft.Management/serviceGroups/{serviceGroupName}/providers/Microsoft.AzureResilienceManagement/drills/{drillName}/drillRuns/{drillRunName}`
  - Operations:
    - [`addNotes`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/drillRun.tsp#L155) — `POST` (action)
    - [`addNotes`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/drillRun.tsp#L288) — `POST` (action)
    - [`failOver`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/drillRun.tsp#L256) — `POST` (action)
    - [`failOver`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/drillRun.tsp#L62) — `POST` (action)
    - [`failOverOld`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/drillRun.tsp#L40) — `POST` (action)
    - [`generateReport`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/drillRun.tsp#L206) — `POST` (action)
    - [`generateReport`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/drillRun.tsp#L333) — `POST` (action)
    - [`get`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/drillRun.tsp#L248) — `GET` (read)
    - [`get`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/drillRun.tsp#L26) — `GET` (read)
    - [`list`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/drillRun.tsp#L252) — `GET` (list)
    - [`list`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/drillRun.tsp#L33) — `GET` (list)
    - [`listReportDownloadUrl`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/drillRun.tsp#L224) — `POST` (action)
    - [`listReportDownloadUrl`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/drillRun.tsp#L348) — `POST` (action)
    - [`markAsComplete`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/drillRun.tsp#L189) — `POST` (action)
    - [`markAsComplete`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/drillRun.tsp#L318) — `POST` (action)
    - [`reprotect`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/drillRun.tsp#L136) — `POST` (action)
    - [`reprotect`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/drillRun.tsp#L272) — `POST` (action)
    - [`reprotectOld`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/drillRun.tsp#L117) — `POST` (action)
    - [`resume`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/drillRun.tsp#L172) — `POST` (action)
    - [`resume`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/drillRun.tsp#L303) — `POST` (action)
    - [`testFailOver`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/drillRun.tsp#L81) — `POST` (action)
    - [`testFailOverCleanup`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/drillRun.tsp#L99) — `POST` (action)

### LRO-DB1D6F801633C7DC

**Operation:** [`Microsoft.AzureResilienceManagement.DrillRuns.failOver`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/drillRun.tsp#L261)<br>
**Location:** [`specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/drillRun.tsp:261:3`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/drillRun.tsp#L261)<br>
**HTTP:** `POST /providers/Microsoft.Management/serviceGroups/{serviceGroupName}/providers/Microsoft.AzureResilienceManagement/drills/{drillName}/drillRuns/{drillRunName}/failOver`<br>
**Diagnostic (warning, default):** The final result type of a long-running POST operation does not match the response. Specify the FinalResult in the LroHeaders parameter to match the response type. For example: 'LroHeaders = ArmLroLocationHeader<FinalResult = ResponseType>'.<br>
**Correlation:** `matched`<br>
**Recommendation (align-lro-final-result):** Preserve the HTTP response contract and existing polling headers. Set the final result to `Microsoft.AzureResilienceManagement.DrillRunActionResponse` in the 202 LRO response metadata, preferably through the standard async template. For an existing location-header override, use `ArmLroLocationHeader<FinalResult = Microsoft.AzureResilienceManagement.DrillRunActionResponse>` within the existing `LroHeaders` expression; retain other header intersections. For a low-level response, configure the corresponding accepted/created response header metadata instead of adding an unsupported template argument. Confirm this matches the service's final polling payload, compare emitted OpenAPI and generated SDK poller results, and recompile. This is a suggested, not applied or service-validated, fix.

**Evidence:**

- Resolved LRO final result: `void`.
- HTTP responses: `200: Microsoft.AzureResilienceManagement.DrillRunActionResponse`, `202: void`, `*: Azure.ResourceManager.CommonTypes.ErrorResponse`.
- Rule-expected result: `Microsoft.AzureResilienceManagement.DrillRunActionResponse`.

**Authored declaration:**

```tsp
@route(ServiceGroupRoute)
  @sharedRoute
  @armResourceAction(DrillRun)
  @post
  @doc("This initiates a new Failover operation on this Drill Run.")
  failOver is ArmResourceActionAsync<
    DrillRun,
    DrillRunFailoverRequest,
    DrillRunActionResponse,
    ServiceGroupAndRequestHeadersParameters,
    LroHeaders = ArmAsyncOperationHeader &
      ArmLroLocationHeader &
      Azure.Core.Foundations.RetryAfterHeader,
    OptionalRequestBody = true
  >
```

**Correlated resource records and operations:**

- [`Microsoft.AzureResilienceManagement/drills/drillRuns`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/models/drill/drillRun.models.tsp#L22)
  - Scope: tenant or provider scope
  - Resource instance path: `/providers/Microsoft.Management/serviceGroups/{serviceGroupName}/providers/Microsoft.AzureResilienceManagement/drills/{drillName}/drillRuns/{drillRunName}`
  - Operations:
    - [`addNotes`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/drillRun.tsp#L155) — `POST` (action)
    - [`addNotes`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/drillRun.tsp#L288) — `POST` (action)
    - [`failOver`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/drillRun.tsp#L256) — `POST` (action)
    - [`failOver`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/drillRun.tsp#L62) — `POST` (action)
    - [`failOverOld`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/drillRun.tsp#L40) — `POST` (action)
    - [`generateReport`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/drillRun.tsp#L206) — `POST` (action)
    - [`generateReport`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/drillRun.tsp#L333) — `POST` (action)
    - [`get`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/drillRun.tsp#L248) — `GET` (read)
    - [`get`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/drillRun.tsp#L26) — `GET` (read)
    - [`list`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/drillRun.tsp#L252) — `GET` (list)
    - [`list`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/drillRun.tsp#L33) — `GET` (list)
    - [`listReportDownloadUrl`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/drillRun.tsp#L224) — `POST` (action)
    - [`listReportDownloadUrl`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/drillRun.tsp#L348) — `POST` (action)
    - [`markAsComplete`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/drillRun.tsp#L189) — `POST` (action)
    - [`markAsComplete`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/drillRun.tsp#L318) — `POST` (action)
    - [`reprotect`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/drillRun.tsp#L136) — `POST` (action)
    - [`reprotect`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/drillRun.tsp#L272) — `POST` (action)
    - [`reprotectOld`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/drillRun.tsp#L117) — `POST` (action)
    - [`resume`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/drillRun.tsp#L172) — `POST` (action)
    - [`resume`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/drillRun.tsp#L303) — `POST` (action)
    - [`testFailOver`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/drillRun.tsp#L81) — `POST` (action)
    - [`testFailOverCleanup`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/drillRun.tsp#L99) — `POST` (action)

### LRO-1578CD1F631F9F87

**Operation:** [`Microsoft.AzureResilienceManagement.DrillRuns.reprotect`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/drillRun.tsp#L277)<br>
**Location:** [`specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/drillRun.tsp:277:3`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/drillRun.tsp#L277)<br>
**HTTP:** `POST /providers/Microsoft.Management/serviceGroups/{serviceGroupName}/providers/Microsoft.AzureResilienceManagement/drills/{drillName}/drillRuns/{drillRunName}/reprotect`<br>
**Diagnostic (warning, default):** The final result type of a long-running POST operation does not match the response. Specify the FinalResult in the LroHeaders parameter to match the response type. For example: 'LroHeaders = ArmLroLocationHeader<FinalResult = ResponseType>'.<br>
**Correlation:** `matched`<br>
**Recommendation (align-lro-final-result):** Preserve the HTTP response contract and existing polling headers. Set the final result to `Microsoft.AzureResilienceManagement.DrillRunActionResponse` in the 202 LRO response metadata, preferably through the standard async template. For an existing location-header override, use `ArmLroLocationHeader<FinalResult = Microsoft.AzureResilienceManagement.DrillRunActionResponse>` within the existing `LroHeaders` expression; retain other header intersections. For a low-level response, configure the corresponding accepted/created response header metadata instead of adding an unsupported template argument. Confirm this matches the service's final polling payload, compare emitted OpenAPI and generated SDK poller results, and recompile. This is a suggested, not applied or service-validated, fix.

**Evidence:**

- Resolved LRO final result: `void`.
- HTTP responses: `200: Microsoft.AzureResilienceManagement.DrillRunActionResponse`, `202: void`, `*: Azure.ResourceManager.CommonTypes.ErrorResponse`.
- Rule-expected result: `Microsoft.AzureResilienceManagement.DrillRunActionResponse`.

**Authored declaration:**

```tsp
@route(ServiceGroupRoute)
  @sharedRoute
  @armResourceAction(DrillRun)
  @post
  @doc("This initiates a new Reprotect operation on this Drill Run.")
  reprotect is ArmResourceActionAsync<
    DrillRun,
    DrillRunReprotectRequest,
    DrillRunActionResponse,
    ServiceGroupAndRequestHeadersParameters,
    LroHeaders = ArmAsyncOperationHeader &
      ArmLroLocationHeader &
      Azure.Core.Foundations.RetryAfterHeader,
    OptionalRequestBody = true
  >
```

**Correlated resource records and operations:**

- [`Microsoft.AzureResilienceManagement/drills/drillRuns`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/models/drill/drillRun.models.tsp#L22)
  - Scope: tenant or provider scope
  - Resource instance path: `/providers/Microsoft.Management/serviceGroups/{serviceGroupName}/providers/Microsoft.AzureResilienceManagement/drills/{drillName}/drillRuns/{drillRunName}`
  - Operations:
    - [`addNotes`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/drillRun.tsp#L155) — `POST` (action)
    - [`addNotes`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/drillRun.tsp#L288) — `POST` (action)
    - [`failOver`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/drillRun.tsp#L256) — `POST` (action)
    - [`failOver`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/drillRun.tsp#L62) — `POST` (action)
    - [`failOverOld`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/drillRun.tsp#L40) — `POST` (action)
    - [`generateReport`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/drillRun.tsp#L206) — `POST` (action)
    - [`generateReport`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/drillRun.tsp#L333) — `POST` (action)
    - [`get`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/drillRun.tsp#L248) — `GET` (read)
    - [`get`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/drillRun.tsp#L26) — `GET` (read)
    - [`list`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/drillRun.tsp#L252) — `GET` (list)
    - [`list`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/drillRun.tsp#L33) — `GET` (list)
    - [`listReportDownloadUrl`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/drillRun.tsp#L224) — `POST` (action)
    - [`listReportDownloadUrl`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/drillRun.tsp#L348) — `POST` (action)
    - [`markAsComplete`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/drillRun.tsp#L189) — `POST` (action)
    - [`markAsComplete`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/drillRun.tsp#L318) — `POST` (action)
    - [`reprotect`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/drillRun.tsp#L136) — `POST` (action)
    - [`reprotect`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/drillRun.tsp#L272) — `POST` (action)
    - [`reprotectOld`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/drillRun.tsp#L117) — `POST` (action)
    - [`resume`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/drillRun.tsp#L172) — `POST` (action)
    - [`resume`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/drillRun.tsp#L303) — `POST` (action)
    - [`testFailOver`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/drillRun.tsp#L81) — `POST` (action)
    - [`testFailOverCleanup`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/drillRun.tsp#L99) — `POST` (action)

### LRO-2B40C259411A4A15

**Operation:** [`Microsoft.AzureResilienceManagement.DrillRuns.addNotes`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/drillRun.tsp#L293)<br>
**Location:** [`specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/drillRun.tsp:293:3`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/drillRun.tsp#L293)<br>
**HTTP:** `POST /providers/Microsoft.Management/serviceGroups/{serviceGroupName}/providers/Microsoft.AzureResilienceManagement/drills/{drillName}/drillRuns/{drillRunName}/addNotes`<br>
**Diagnostic (warning, default):** The final result type of a long-running POST operation does not match the response. Specify the FinalResult in the LroHeaders parameter to match the response type. For example: 'LroHeaders = ArmLroLocationHeader<FinalResult = ResponseType>'.<br>
**Correlation:** `matched`<br>
**Recommendation (align-lro-final-result):** Preserve the HTTP response contract and existing polling headers. Set the final result to `Microsoft.AzureResilienceManagement.DrillRunActionResponse` in the 202 LRO response metadata, preferably through the standard async template. For an existing location-header override, use `ArmLroLocationHeader<FinalResult = Microsoft.AzureResilienceManagement.DrillRunActionResponse>` within the existing `LroHeaders` expression; retain other header intersections. For a low-level response, configure the corresponding accepted/created response header metadata instead of adding an unsupported template argument. Confirm this matches the service's final polling payload, compare emitted OpenAPI and generated SDK poller results, and recompile. This is a suggested, not applied or service-validated, fix.

**Evidence:**

- Resolved LRO final result: `void`.
- HTTP responses: `200: Microsoft.AzureResilienceManagement.DrillRunActionResponse`, `202: void`, `*: Azure.ResourceManager.CommonTypes.ErrorResponse`.
- Rule-expected result: `Microsoft.AzureResilienceManagement.DrillRunActionResponse`.

**Authored declaration:**

```tsp
@route(ServiceGroupRoute)
  @armResourceAction(DrillRun)
  @post
  @doc("This enables the user to add notes on this Drill Run.")
  @sharedRoute
  addNotes is ArmResourceActionAsync<
    DrillRun,
    DrillRunAddNotesRequest,
    DrillRunActionResponse,
    ServiceGroupAndRequestHeadersParameters,
    LroHeaders = ArmAsyncOperationHeader &
      ArmLroLocationHeader &
      Azure.Core.Foundations.RetryAfterHeader
  >
```

**Correlated resource records and operations:**

- [`Microsoft.AzureResilienceManagement/drills/drillRuns`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/models/drill/drillRun.models.tsp#L22)
  - Scope: tenant or provider scope
  - Resource instance path: `/providers/Microsoft.Management/serviceGroups/{serviceGroupName}/providers/Microsoft.AzureResilienceManagement/drills/{drillName}/drillRuns/{drillRunName}`
  - Operations:
    - [`addNotes`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/drillRun.tsp#L155) — `POST` (action)
    - [`addNotes`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/drillRun.tsp#L288) — `POST` (action)
    - [`failOver`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/drillRun.tsp#L256) — `POST` (action)
    - [`failOver`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/drillRun.tsp#L62) — `POST` (action)
    - [`failOverOld`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/drillRun.tsp#L40) — `POST` (action)
    - [`generateReport`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/drillRun.tsp#L206) — `POST` (action)
    - [`generateReport`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/drillRun.tsp#L333) — `POST` (action)
    - [`get`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/drillRun.tsp#L248) — `GET` (read)
    - [`get`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/drillRun.tsp#L26) — `GET` (read)
    - [`list`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/drillRun.tsp#L252) — `GET` (list)
    - [`list`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/drillRun.tsp#L33) — `GET` (list)
    - [`listReportDownloadUrl`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/drillRun.tsp#L224) — `POST` (action)
    - [`listReportDownloadUrl`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/drillRun.tsp#L348) — `POST` (action)
    - [`markAsComplete`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/drillRun.tsp#L189) — `POST` (action)
    - [`markAsComplete`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/drillRun.tsp#L318) — `POST` (action)
    - [`reprotect`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/drillRun.tsp#L136) — `POST` (action)
    - [`reprotect`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/drillRun.tsp#L272) — `POST` (action)
    - [`reprotectOld`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/drillRun.tsp#L117) — `POST` (action)
    - [`resume`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/drillRun.tsp#L172) — `POST` (action)
    - [`resume`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/drillRun.tsp#L303) — `POST` (action)
    - [`testFailOver`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/drillRun.tsp#L81) — `POST` (action)
    - [`testFailOverCleanup`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/drillRun.tsp#L99) — `POST` (action)

### LRO-9678630F7606E1BE

**Operation:** [`Microsoft.AzureResilienceManagement.DrillRuns.resume`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/drillRun.tsp#L308)<br>
**Location:** [`specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/drillRun.tsp:308:3`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/drillRun.tsp#L308)<br>
**HTTP:** `POST /providers/Microsoft.Management/serviceGroups/{serviceGroupName}/providers/Microsoft.AzureResilienceManagement/drills/{drillName}/drillRuns/{drillRunName}/resume`<br>
**Diagnostic (warning, default):** The final result type of a long-running POST operation does not match the response. Specify the FinalResult in the LroHeaders parameter to match the response type. For example: 'LroHeaders = ArmLroLocationHeader<FinalResult = ResponseType>'.<br>
**Correlation:** `matched`<br>
**Recommendation (align-lro-final-result):** Preserve the HTTP response contract and existing polling headers. Set the final result to `Microsoft.AzureResilienceManagement.DrillRunActionResponse` in the 202 LRO response metadata, preferably through the standard async template. For an existing location-header override, use `ArmLroLocationHeader<FinalResult = Microsoft.AzureResilienceManagement.DrillRunActionResponse>` within the existing `LroHeaders` expression; retain other header intersections. For a low-level response, configure the corresponding accepted/created response header metadata instead of adding an unsupported template argument. Confirm this matches the service's final polling payload, compare emitted OpenAPI and generated SDK poller results, and recompile. This is a suggested, not applied or service-validated, fix.

**Evidence:**

- Resolved LRO final result: `void`.
- HTTP responses: `200: Microsoft.AzureResilienceManagement.DrillRunActionResponse`, `202: void`, `*: Azure.ResourceManager.CommonTypes.ErrorResponse`.
- Rule-expected result: `Microsoft.AzureResilienceManagement.DrillRunActionResponse`.

**Authored declaration:**

```tsp
@route(ServiceGroupRoute)
  @armResourceAction(DrillRun)
  @post
  @doc("This unblocks a Failover workflow that is paused after the Fault stage, to proceed to the Failover stage.")
  @sharedRoute
  resume is ArmResourceActionAsync<
    DrillRun,
    void,
    DrillRunActionResponse,
    ServiceGroupAndRequestHeadersParameters,
    LroHeaders = ArmAsyncOperationHeader &
      ArmLroLocationHeader &
      Azure.Core.Foundations.RetryAfterHeader
  >
```

**Correlated resource records and operations:**

- [`Microsoft.AzureResilienceManagement/drills/drillRuns`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/models/drill/drillRun.models.tsp#L22)
  - Scope: tenant or provider scope
  - Resource instance path: `/providers/Microsoft.Management/serviceGroups/{serviceGroupName}/providers/Microsoft.AzureResilienceManagement/drills/{drillName}/drillRuns/{drillRunName}`
  - Operations:
    - [`addNotes`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/drillRun.tsp#L155) — `POST` (action)
    - [`addNotes`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/drillRun.tsp#L288) — `POST` (action)
    - [`failOver`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/drillRun.tsp#L256) — `POST` (action)
    - [`failOver`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/drillRun.tsp#L62) — `POST` (action)
    - [`failOverOld`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/drillRun.tsp#L40) — `POST` (action)
    - [`generateReport`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/drillRun.tsp#L206) — `POST` (action)
    - [`generateReport`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/drillRun.tsp#L333) — `POST` (action)
    - [`get`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/drillRun.tsp#L248) — `GET` (read)
    - [`get`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/drillRun.tsp#L26) — `GET` (read)
    - [`list`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/drillRun.tsp#L252) — `GET` (list)
    - [`list`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/drillRun.tsp#L33) — `GET` (list)
    - [`listReportDownloadUrl`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/drillRun.tsp#L224) — `POST` (action)
    - [`listReportDownloadUrl`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/drillRun.tsp#L348) — `POST` (action)
    - [`markAsComplete`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/drillRun.tsp#L189) — `POST` (action)
    - [`markAsComplete`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/drillRun.tsp#L318) — `POST` (action)
    - [`reprotect`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/drillRun.tsp#L136) — `POST` (action)
    - [`reprotect`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/drillRun.tsp#L272) — `POST` (action)
    - [`reprotectOld`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/drillRun.tsp#L117) — `POST` (action)
    - [`resume`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/drillRun.tsp#L172) — `POST` (action)
    - [`resume`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/drillRun.tsp#L303) — `POST` (action)
    - [`testFailOver`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/drillRun.tsp#L81) — `POST` (action)
    - [`testFailOverCleanup`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/drillRun.tsp#L99) — `POST` (action)

### LRO-100F94E6220B744F

**Operation:** [`Microsoft.AzureResilienceManagement.DrillRuns.markAsComplete`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/drillRun.tsp#L323)<br>
**Location:** [`specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/drillRun.tsp:323:3`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/drillRun.tsp#L323)<br>
**HTTP:** `POST /providers/Microsoft.Management/serviceGroups/{serviceGroupName}/providers/Microsoft.AzureResilienceManagement/drills/{drillName}/drillRuns/{drillRunName}/markAsComplete`<br>
**Diagnostic (warning, default):** The final result type of a long-running POST operation does not match the response. Specify the FinalResult in the LroHeaders parameter to match the response type. For example: 'LroHeaders = ArmLroLocationHeader<FinalResult = ResponseType>'.<br>
**Correlation:** `matched`<br>
**Recommendation (align-lro-final-result):** Preserve the HTTP response contract and existing polling headers. Set the final result to `Microsoft.AzureResilienceManagement.MarkAsCompleteResponse` in the 202 LRO response metadata, preferably through the standard async template. For an existing location-header override, use `ArmLroLocationHeader<FinalResult = Microsoft.AzureResilienceManagement.MarkAsCompleteResponse>` within the existing `LroHeaders` expression; retain other header intersections. For a low-level response, configure the corresponding accepted/created response header metadata instead of adding an unsupported template argument. Confirm this matches the service's final polling payload, compare emitted OpenAPI and generated SDK poller results, and recompile. This is a suggested, not applied or service-validated, fix.

**Evidence:**

- Resolved LRO final result: `void`.
- HTTP responses: `200: Microsoft.AzureResilienceManagement.MarkAsCompleteResponse`, `202: void`, `*: Azure.ResourceManager.CommonTypes.ErrorResponse`.
- Rule-expected result: `Microsoft.AzureResilienceManagement.MarkAsCompleteResponse`.

**Authored declaration:**

```tsp
@route(ServiceGroupRoute)
  @armResourceAction(DrillRun)
  @post
  @doc("This enables the user to mark this stage as complete, disabling further retries on it.")
  @sharedRoute
  markAsComplete is ArmResourceActionAsync<
    DrillRun,
    MarkAsCompleteRequest,
    MarkAsCompleteResponse,
    ServiceGroupAndRequestHeadersParameters,
    LroHeaders = ArmAsyncOperationHeader &
      ArmLroLocationHeader &
      Azure.Core.Foundations.RetryAfterHeader
  >
```

**Correlated resource records and operations:**

- [`Microsoft.AzureResilienceManagement/drills/drillRuns`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/models/drill/drillRun.models.tsp#L22)
  - Scope: tenant or provider scope
  - Resource instance path: `/providers/Microsoft.Management/serviceGroups/{serviceGroupName}/providers/Microsoft.AzureResilienceManagement/drills/{drillName}/drillRuns/{drillRunName}`
  - Operations:
    - [`addNotes`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/drillRun.tsp#L155) — `POST` (action)
    - [`addNotes`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/drillRun.tsp#L288) — `POST` (action)
    - [`failOver`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/drillRun.tsp#L256) — `POST` (action)
    - [`failOver`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/drillRun.tsp#L62) — `POST` (action)
    - [`failOverOld`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/drillRun.tsp#L40) — `POST` (action)
    - [`generateReport`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/drillRun.tsp#L206) — `POST` (action)
    - [`generateReport`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/drillRun.tsp#L333) — `POST` (action)
    - [`get`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/drillRun.tsp#L248) — `GET` (read)
    - [`get`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/drillRun.tsp#L26) — `GET` (read)
    - [`list`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/drillRun.tsp#L252) — `GET` (list)
    - [`list`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/drillRun.tsp#L33) — `GET` (list)
    - [`listReportDownloadUrl`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/drillRun.tsp#L224) — `POST` (action)
    - [`listReportDownloadUrl`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/drillRun.tsp#L348) — `POST` (action)
    - [`markAsComplete`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/drillRun.tsp#L189) — `POST` (action)
    - [`markAsComplete`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/drillRun.tsp#L318) — `POST` (action)
    - [`reprotect`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/drillRun.tsp#L136) — `POST` (action)
    - [`reprotect`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/drillRun.tsp#L272) — `POST` (action)
    - [`reprotectOld`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/drillRun.tsp#L117) — `POST` (action)
    - [`resume`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/drillRun.tsp#L172) — `POST` (action)
    - [`resume`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/drillRun.tsp#L303) — `POST` (action)
    - [`testFailOver`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/drillRun.tsp#L81) — `POST` (action)
    - [`testFailOverCleanup`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/drillRun.tsp#L99) — `POST` (action)

### LRO-29FAED381081E284

**Operation:** [`Microsoft.AzureResilienceManagement.GoalAssignments.createOrUpdate`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/goal.tsp#L142)<br>
**Location:** [`specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/goal.tsp:142:3`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/goal.tsp#L142)<br>
**HTTP:** `PUT /providers/Microsoft.Management/serviceGroups/{serviceGroupName}/providers/Microsoft.AzureResilienceManagement/goalAssignments/{goalAssignmentName}`<br>
**Diagnostic (warning, mismatchedPutOperation):** The final result type of operation createOrUpdate does not match the resource type. Please use standard Async templates or set the FinalResult type in the 201 response.<br>
**Correlation:** `matched`<br>
**Recommendation (align-lro-final-result):** Preserve the HTTP response contract and existing polling headers. Set the final result to `Microsoft.AzureResilienceManagement.GoalAssignment` in the 201 LRO response metadata, preferably through the standard async template. For an existing location-header override, use `ArmLroLocationHeader<FinalResult = Microsoft.AzureResilienceManagement.GoalAssignment>` within the existing `LroHeaders` expression; retain other header intersections. For a low-level response, configure the corresponding accepted/created response header metadata instead of adding an unsupported template argument. Confirm this matches the service's final polling payload, compare emitted OpenAPI and generated SDK poller results, and recompile. This is a suggested, not applied or service-validated, fix.

**Evidence:**

- Resolved LRO final result: `void`.
- HTTP responses: `200: Microsoft.AzureResilienceManagement.GoalAssignment`, `201: Microsoft.AzureResilienceManagement.GoalAssignment`, `*: Azure.ResourceManager.CommonTypes.ErrorResponse`.
- Rule-expected result: `Microsoft.AzureResilienceManagement.GoalAssignment`.

**Authored declaration:**

```tsp
@doc("Creates or updates a goal assignment.")
  @route(ServiceGroupRoute)
  @sharedRoute
  createOrUpdate is ArmResourceCreateOrReplaceAsync<
    GoalAssignment,
    ServiceGroupParameters,
    LroHeaders = ArmAsyncOperationHeader &
      ArmLroLocationHeader &
      Azure.Core.Foundations.RetryAfterHeader
  >
```

**Correlated resource records and operations:**

- [`Microsoft.AzureResilienceManagement/goalAssignments`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/models/goals/goalAssignment.tsp#L77)
  - Scope: tenant or provider scope
  - Resource instance path: `/providers/Microsoft.Management/serviceGroups/{serviceGroupName}/providers/Microsoft.AzureResilienceManagement/goalAssignments/{goalAssignmentName}`
  - Operations:
    - [`createOrUpdate`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/goal.tsp#L139) — `PUT` (createOrUpdate)
    - [`createOrUpdate`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/goal.tsp#L31) — `PUT` (createOrUpdate)
    - [`delete`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/goal.tsp#L192) — `DELETE` (delete)
    - [`delete`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/goal.tsp#L92) — `DELETE` (delete)
    - [`get`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/goal.tsp#L134) — `GET` (read)
    - [`get`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/goal.tsp#L24) — `GET` (read)
    - [`list`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/goal.tsp#L123) — `GET` (list)
    - [`list`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/goal.tsp#L218) — `GET` (list)
    - [`recommendCapacity`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/goal.tsp#L105) — `POST` (action)
    - [`recommendCapacity`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/goal.tsp#L203) — `POST` (action)
    - [`refreshGoalResources`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/goal.tsp#L177) — `POST` (action)
    - [`refreshGoalResources`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/goal.tsp#L75) — `POST` (action)
    - [`update`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/goal.tsp#L150) — `PATCH` (update)
    - [`update`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/goal.tsp#L44) — `PATCH` (update)
    - [`updateGoalResources`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/goal.tsp#L162) — `POST` (action)
    - [`updateGoalResources`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/goal.tsp#L58) — `POST` (action)

### LRO-EC4C0B4D93CCE8F8

**Operation:** [`Microsoft.AzureResilienceManagement.GoalAssignments.update`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/goal.tsp#L153)<br>
**Location:** [`specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/goal.tsp:153:3`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/goal.tsp#L153)<br>
**HTTP:** `PATCH /providers/Microsoft.Management/serviceGroups/{serviceGroupName}/providers/Microsoft.AzureResilienceManagement/goalAssignments/{goalAssignmentName}`<br>
**Diagnostic (warning, mismatchedPatchOperation):** The final result type of operation update does not match the resource type. Please use standard Async templates or set the FinalResult type in the 202 response.<br>
**Correlation:** `matched`<br>
**Recommendation (align-lro-final-result):** Preserve the HTTP response contract and existing polling headers. Set the final result to `Microsoft.AzureResilienceManagement.GoalAssignment` in the 202 LRO response metadata, preferably through the standard async template. For an existing location-header override, use `ArmLroLocationHeader<FinalResult = Microsoft.AzureResilienceManagement.GoalAssignment>` within the existing `LroHeaders` expression; retain other header intersections. For a low-level response, configure the corresponding accepted/created response header metadata instead of adding an unsupported template argument. Confirm this matches the service's final polling payload, compare emitted OpenAPI and generated SDK poller results, and recompile. This is a suggested, not applied or service-validated, fix.

**Evidence:**

- Resolved LRO final result: `void`.
- HTTP responses: `200: Microsoft.AzureResilienceManagement.GoalAssignment`, `202: void`, `*: Azure.ResourceManager.CommonTypes.ErrorResponse`.
- Rule-expected result: `Microsoft.AzureResilienceManagement.GoalAssignment`.

**Authored declaration:**

```tsp
@doc("Updates a goal assignment.")
  @route(ServiceGroupRoute)
  @sharedRoute
  update is ArmResourcePatchAsync<
    GoalAssignment,
    GoalAssignmentProperties,
    ServiceGroupParameters,
    LroHeaders = ArmAsyncOperationHeader &
      ArmLroLocationHeader &
      Azure.Core.Foundations.RetryAfterHeader
  >
```

**Correlated resource records and operations:**

- [`Microsoft.AzureResilienceManagement/goalAssignments`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/models/goals/goalAssignment.tsp#L77)
  - Scope: tenant or provider scope
  - Resource instance path: `/providers/Microsoft.Management/serviceGroups/{serviceGroupName}/providers/Microsoft.AzureResilienceManagement/goalAssignments/{goalAssignmentName}`
  - Operations:
    - [`createOrUpdate`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/goal.tsp#L139) — `PUT` (createOrUpdate)
    - [`createOrUpdate`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/goal.tsp#L31) — `PUT` (createOrUpdate)
    - [`delete`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/goal.tsp#L192) — `DELETE` (delete)
    - [`delete`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/goal.tsp#L92) — `DELETE` (delete)
    - [`get`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/goal.tsp#L134) — `GET` (read)
    - [`get`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/goal.tsp#L24) — `GET` (read)
    - [`list`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/goal.tsp#L123) — `GET` (list)
    - [`list`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/goal.tsp#L218) — `GET` (list)
    - [`recommendCapacity`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/goal.tsp#L105) — `POST` (action)
    - [`recommendCapacity`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/goal.tsp#L203) — `POST` (action)
    - [`refreshGoalResources`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/goal.tsp#L177) — `POST` (action)
    - [`refreshGoalResources`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/goal.tsp#L75) — `POST` (action)
    - [`update`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/goal.tsp#L150) — `PATCH` (update)
    - [`update`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/goal.tsp#L44) — `PATCH` (update)
    - [`updateGoalResources`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/goal.tsp#L162) — `POST` (action)
    - [`updateGoalResources`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/goal.tsp#L58) — `POST` (action)

### LRO-563F955C42437E2E

**Operation:** [`Microsoft.AzureResilienceManagement.GoalAssignments.updateGoalResources`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/goal.tsp#L167)<br>
**Location:** [`specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/goal.tsp:167:3`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/goal.tsp#L167)<br>
**HTTP:** `POST /providers/Microsoft.Management/serviceGroups/{serviceGroupName}/providers/Microsoft.AzureResilienceManagement/goalAssignments/{goalAssignmentName}/updateGoalResources`<br>
**Diagnostic (warning, default):** The final result type of a long-running POST operation does not match the response. Specify the FinalResult in the LroHeaders parameter to match the response type. For example: 'LroHeaders = ArmLroLocationHeader<FinalResult = ResponseType>'.<br>
**Correlation:** `matched`<br>
**Recommendation (align-lro-final-result):** Preserve the HTTP response contract and existing polling headers. Set the final result to `Microsoft.AzureResilienceManagement.UpdateGoalResourceResponse` in the 202 LRO response metadata, preferably through the standard async template. For an existing location-header override, use `ArmLroLocationHeader<FinalResult = Microsoft.AzureResilienceManagement.UpdateGoalResourceResponse>` within the existing `LroHeaders` expression; retain other header intersections. For a low-level response, configure the corresponding accepted/created response header metadata instead of adding an unsupported template argument. Confirm this matches the service's final polling payload, compare emitted OpenAPI and generated SDK poller results, and recompile. This is a suggested, not applied or service-validated, fix.

**Evidence:**

- Resolved LRO final result: `void`.
- HTTP responses: `200: Microsoft.AzureResilienceManagement.UpdateGoalResourceResponse`, `202: void`, `*: Azure.ResourceManager.CommonTypes.ErrorResponse`.
- Rule-expected result: `Microsoft.AzureResilienceManagement.UpdateGoalResourceResponse`.

**Authored declaration:**

```tsp
@doc("Updates goal resources under a goal assignment.")
  @route(ServiceGroupRoute)
  @TypeSpec.Rest.action("updateGoalResources")
  @post
  @sharedRoute
  updateGoalResources is ArmResourceActionAsync<
    GoalAssignment,
    UpdateGoalResourceRequest,
    UpdateGoalResourceResponse,
    ServiceGroupParameters,
    LroHeaders = ArmAsyncOperationHeader &
      ArmLroLocationHeader &
      Azure.Core.Foundations.RetryAfterHeader
  >
```

**Correlated resource records and operations:**

- [`Microsoft.AzureResilienceManagement/goalAssignments`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/models/goals/goalAssignment.tsp#L77)
  - Scope: tenant or provider scope
  - Resource instance path: `/providers/Microsoft.Management/serviceGroups/{serviceGroupName}/providers/Microsoft.AzureResilienceManagement/goalAssignments/{goalAssignmentName}`
  - Operations:
    - [`createOrUpdate`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/goal.tsp#L139) — `PUT` (createOrUpdate)
    - [`createOrUpdate`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/goal.tsp#L31) — `PUT` (createOrUpdate)
    - [`delete`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/goal.tsp#L192) — `DELETE` (delete)
    - [`delete`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/goal.tsp#L92) — `DELETE` (delete)
    - [`get`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/goal.tsp#L134) — `GET` (read)
    - [`get`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/goal.tsp#L24) — `GET` (read)
    - [`list`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/goal.tsp#L123) — `GET` (list)
    - [`list`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/goal.tsp#L218) — `GET` (list)
    - [`recommendCapacity`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/goal.tsp#L105) — `POST` (action)
    - [`recommendCapacity`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/goal.tsp#L203) — `POST` (action)
    - [`refreshGoalResources`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/goal.tsp#L177) — `POST` (action)
    - [`refreshGoalResources`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/goal.tsp#L75) — `POST` (action)
    - [`update`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/goal.tsp#L150) — `PATCH` (update)
    - [`update`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/goal.tsp#L44) — `PATCH` (update)
    - [`updateGoalResources`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/goal.tsp#L162) — `POST` (action)
    - [`updateGoalResources`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/goal.tsp#L58) — `POST` (action)

### LRO-4700F4B6E2A647B3

**Operation:** [`Microsoft.AzureResilienceManagement.GoalAssignments.refreshGoalResources`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/goal.tsp#L182)<br>
**Location:** [`specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/goal.tsp:182:3`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/goal.tsp#L182)<br>
**HTTP:** `POST /providers/Microsoft.Management/serviceGroups/{serviceGroupName}/providers/Microsoft.AzureResilienceManagement/goalAssignments/{goalAssignmentName}/refreshGoalResources`<br>
**Diagnostic (warning, default):** The final result type of a long-running POST operation does not match the response. Specify the FinalResult in the LroHeaders parameter to match the response type. For example: 'LroHeaders = ArmLroLocationHeader<FinalResult = ResponseType>'.<br>
**Correlation:** `matched`<br>
**Recommendation (align-lro-final-result):** Preserve the HTTP response contract and existing polling headers. Set the final result to `Microsoft.AzureResilienceManagement.RefreshGoalResourcesResponse` in the 202 LRO response metadata, preferably through the standard async template. For an existing location-header override, use `ArmLroLocationHeader<FinalResult = Microsoft.AzureResilienceManagement.RefreshGoalResourcesResponse>` within the existing `LroHeaders` expression; retain other header intersections. For a low-level response, configure the corresponding accepted/created response header metadata instead of adding an unsupported template argument. Confirm this matches the service's final polling payload, compare emitted OpenAPI and generated SDK poller results, and recompile. This is a suggested, not applied or service-validated, fix.

**Evidence:**

- Resolved LRO final result: `void`.
- HTTP responses: `200: Microsoft.AzureResilienceManagement.RefreshGoalResourcesResponse`, `202: void`, `*: Azure.ResourceManager.CommonTypes.ErrorResponse`.
- Rule-expected result: `Microsoft.AzureResilienceManagement.RefreshGoalResourcesResponse`.

**Authored declaration:**

```tsp
@doc("Refreshes the goal resources under a goal assignment. This operation scans for new resources under the scope of the assignment.")
  @route(ServiceGroupRoute)
  @TypeSpec.Rest.action("refreshGoalResources")
  @post
  @sharedRoute
  refreshGoalResources is ArmResourceActionAsync<
    GoalAssignment,
    void,
    RefreshGoalResourcesResponse,
    ServiceGroupParameters,
    LroHeaders = ArmAsyncOperationHeader &
      ArmLroLocationHeader &
      Azure.Core.Foundations.RetryAfterHeader
  >
```

**Correlated resource records and operations:**

- [`Microsoft.AzureResilienceManagement/goalAssignments`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/models/goals/goalAssignment.tsp#L77)
  - Scope: tenant or provider scope
  - Resource instance path: `/providers/Microsoft.Management/serviceGroups/{serviceGroupName}/providers/Microsoft.AzureResilienceManagement/goalAssignments/{goalAssignmentName}`
  - Operations:
    - [`createOrUpdate`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/goal.tsp#L139) — `PUT` (createOrUpdate)
    - [`createOrUpdate`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/goal.tsp#L31) — `PUT` (createOrUpdate)
    - [`delete`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/goal.tsp#L192) — `DELETE` (delete)
    - [`delete`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/goal.tsp#L92) — `DELETE` (delete)
    - [`get`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/goal.tsp#L134) — `GET` (read)
    - [`get`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/goal.tsp#L24) — `GET` (read)
    - [`list`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/goal.tsp#L123) — `GET` (list)
    - [`list`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/goal.tsp#L218) — `GET` (list)
    - [`recommendCapacity`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/goal.tsp#L105) — `POST` (action)
    - [`recommendCapacity`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/goal.tsp#L203) — `POST` (action)
    - [`refreshGoalResources`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/goal.tsp#L177) — `POST` (action)
    - [`refreshGoalResources`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/goal.tsp#L75) — `POST` (action)
    - [`update`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/goal.tsp#L150) — `PATCH` (update)
    - [`update`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/goal.tsp#L44) — `PATCH` (update)
    - [`updateGoalResources`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/goal.tsp#L162) — `POST` (action)
    - [`updateGoalResources`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/goal.tsp#L58) — `POST` (action)

### LRO-6724A2F9875FBBD9

**Operation:** [`Microsoft.AzureResilienceManagement.GoalAssignments.recommendCapacity`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/goal.tsp#L208)<br>
**Location:** [`specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/goal.tsp:208:3`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/goal.tsp#L208)<br>
**HTTP:** `POST /providers/Microsoft.Management/serviceGroups/{serviceGroupName}/providers/Microsoft.AzureResilienceManagement/goalAssignments/{goalAssignmentName}/recommendCapacity`<br>
**Diagnostic (warning, default):** The final result type of a long-running POST operation does not match the response. Specify the FinalResult in the LroHeaders parameter to match the response type. For example: 'LroHeaders = ArmLroLocationHeader<FinalResult = ResponseType>'.<br>
**Correlation:** `matched`<br>
**Recommendation (align-lro-final-result):** Preserve the HTTP response contract and existing polling headers. Set the final result to `Microsoft.AzureResilienceManagement.RecommendCapacityResult` in the 202 LRO response metadata, preferably through the standard async template. For an existing location-header override, use `ArmLroLocationHeader<FinalResult = Microsoft.AzureResilienceManagement.RecommendCapacityResult>` within the existing `LroHeaders` expression; retain other header intersections. For a low-level response, configure the corresponding accepted/created response header metadata instead of adding an unsupported template argument. Confirm this matches the service's final polling payload, compare emitted OpenAPI and generated SDK poller results, and recompile. This is a suggested, not applied or service-validated, fix.

**Evidence:**

- Resolved LRO final result: `void`.
- HTTP responses: `200: Microsoft.AzureResilienceManagement.RecommendCapacityResult`, `202: void`, `*: Azure.ResourceManager.CommonTypes.ErrorResponse`.
- Rule-expected result: `Microsoft.AzureResilienceManagement.RecommendCapacityResult`.

**Authored declaration:**

```tsp
@doc("Recommends capacity improvements for resources under the goal assignment's scope. Returns AI-powered capacity assessments and recommendations.")
  @route(ServiceGroupRoute)
  @TypeSpec.Rest.action("recommendCapacity")
  @post
  @sharedRoute
  recommendCapacity is ArmResourceActionAsync<
    GoalAssignment,
    RecommendCapacityRequest,
    RecommendCapacityResult,
    ServiceGroupParameters,
    LroHeaders = ArmAsyncOperationHeader &
      ArmLroLocationHeader &
      Azure.Core.Foundations.RetryAfterHeader
  >
```

**Correlated resource records and operations:**

- [`Microsoft.AzureResilienceManagement/goalAssignments`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/models/goals/goalAssignment.tsp#L77)
  - Scope: tenant or provider scope
  - Resource instance path: `/providers/Microsoft.Management/serviceGroups/{serviceGroupName}/providers/Microsoft.AzureResilienceManagement/goalAssignments/{goalAssignmentName}`
  - Operations:
    - [`createOrUpdate`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/goal.tsp#L139) — `PUT` (createOrUpdate)
    - [`createOrUpdate`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/goal.tsp#L31) — `PUT` (createOrUpdate)
    - [`delete`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/goal.tsp#L192) — `DELETE` (delete)
    - [`delete`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/goal.tsp#L92) — `DELETE` (delete)
    - [`get`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/goal.tsp#L134) — `GET` (read)
    - [`get`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/goal.tsp#L24) — `GET` (read)
    - [`list`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/goal.tsp#L123) — `GET` (list)
    - [`list`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/goal.tsp#L218) — `GET` (list)
    - [`recommendCapacity`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/goal.tsp#L105) — `POST` (action)
    - [`recommendCapacity`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/goal.tsp#L203) — `POST` (action)
    - [`refreshGoalResources`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/goal.tsp#L177) — `POST` (action)
    - [`refreshGoalResources`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/goal.tsp#L75) — `POST` (action)
    - [`update`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/goal.tsp#L150) — `PATCH` (update)
    - [`update`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/goal.tsp#L44) — `PATCH` (update)
    - [`updateGoalResources`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/goal.tsp#L162) — `POST` (action)
    - [`updateGoalResources`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/goal.tsp#L58) — `POST` (action)

### LRO-7F00E8353C5A1112

**Operation:** [`Microsoft.AzureResilienceManagement.GoalTemplates.update`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/goal.tsp#L246)<br>
**Location:** [`specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/goal.tsp:246:3`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/goal.tsp#L246)<br>
**HTTP:** `PATCH /providers/Microsoft.Management/serviceGroups/{serviceGroupName}/providers/Microsoft.AzureResilienceManagement/goalTemplates/{goalTemplateName}`<br>
**Diagnostic (warning, mismatchedPatchOperation):** The final result type of operation update does not match the resource type. Please use standard Async templates or set the FinalResult type in the 202 response.<br>
**Correlation:** `matched`<br>
**Recommendation (align-lro-final-result):** Preserve the HTTP response contract and existing polling headers. Set the final result to `Microsoft.AzureResilienceManagement.GoalTemplate` in the 202 LRO response metadata, preferably through the standard async template. For an existing location-header override, use `ArmLroLocationHeader<FinalResult = Microsoft.AzureResilienceManagement.GoalTemplate>` within the existing `LroHeaders` expression; retain other header intersections. For a low-level response, configure the corresponding accepted/created response header metadata instead of adding an unsupported template argument. Confirm this matches the service's final polling payload, compare emitted OpenAPI and generated SDK poller results, and recompile. This is a suggested, not applied or service-validated, fix.

**Evidence:**

- Resolved LRO final result: `void`.
- HTTP responses: `200: Microsoft.AzureResilienceManagement.GoalTemplate`, `202: void`, `*: Azure.ResourceManager.CommonTypes.ErrorResponse`.
- Rule-expected result: `Microsoft.AzureResilienceManagement.GoalTemplate`.

**Authored declaration:**

```tsp
#deprecated "GoalTemplate is deprecated and removed in 2026-09-30-preview."
  @doc("Updates a goal template. Deprecated: the GoalTemplate resource type is deprecated and is removed in 2026-09-30-preview. Set resiliency intent directly on the GoalAssignment (requireZonalResiliency, requireRegionalResiliency) and read resource posture from GoalResource (zonalResiliency, regionalResiliency) instead.")
  @route(ServiceGroupRoute)
  @summary("Deprecated. Set resiliency intent on GoalAssignment and read resource posture from GoalResource instead.")
  update is ArmResourcePatchAsync<
    GoalTemplate,
    GoalTemplateProperties,
    ServiceGroupParameters,
    LroHeaders = ArmAsyncOperationHeader &
      ArmLroLocationHeader &
      Azure.Core.Foundations.RetryAfterHeader
  >
```

**Correlated resource records and operations:**

- [`Microsoft.AzureResilienceManagement/goalTemplates`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/models/goals/goalTemplate.tsp#L48)
  - Scope: tenant or provider scope
  - Resource instance path: `/providers/Microsoft.Management/serviceGroups/{serviceGroupName}/providers/Microsoft.AzureResilienceManagement/goalTemplates/{goalTemplateName}`
  - Operations:
    - [`createOrUpdate`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/goal.tsp#L233) — `PUT` (createOrUpdate)
    - [`delete`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/goal.tsp#L255) — `DELETE` (delete)
    - [`get`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/goal.tsp#L227) — `GET` (read)
    - [`list`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/goal.tsp#L264) — `GET` (list)
    - [`update`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/goal.tsp#L242) — `PATCH` (update)

### LRO-DB83EB333FF31CD6

**Operation:** [`Microsoft.AzureResilienceManagement.RecoveryPlanActions.finalize`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/recoveryPlans.tsp#L406)<br>
**Location:** [`specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/recoveryPlans.tsp:406:3`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/recoveryPlans.tsp#L406)<br>
**HTTP:** `POST /providers/Microsoft.Management/serviceGroups/{serviceGroupName}/providers/Microsoft.AzureResilienceManagement/recoveryPlans/{recoveryPlanName}/finalize`<br>
**Diagnostic (warning, default):** The final result type of a long-running POST operation does not match the response. Specify the FinalResult in the LroHeaders parameter to match the response type. For example: 'LroHeaders = ArmLroLocationHeader<FinalResult = ResponseType>'.<br>
**Correlation:** `matched`<br>
**Recommendation (align-lro-final-result):** Preserve the HTTP response contract and existing polling headers. Set the final result to `Azure.ResourceManager.CommonTypes.ErrorResponse` in the 202 LRO response metadata, preferably through the standard async template. For an existing location-header override, use `ArmLroLocationHeader<FinalResult = Azure.ResourceManager.CommonTypes.ErrorResponse>` within the existing `LroHeaders` expression; retain other header intersections. For a low-level response, configure the corresponding accepted/created response header metadata instead of adding an unsupported template argument. Confirm this matches the service's final polling payload, compare emitted OpenAPI and generated SDK poller results, and recompile. This is a suggested, not applied or service-validated, fix.

**Evidence:**

- Resolved LRO final result: `Azure.ResourceManager.ArmResponse<Azure.ResourceManager.CommonTypes.ErrorResponse>`.
- HTTP responses: `202: void`, `200: Azure.ResourceManager.CommonTypes.ErrorResponse`, `*: Azure.ResourceManager.CommonTypes.ErrorResponse`.
- Rule-expected result: `Azure.ResourceManager.CommonTypes.ErrorResponse`.

**Authored declaration:**

```tsp
@route(ServiceGroupRoute)
  @post
  @doc("This action finalizes the recovery orchestration plan, ensuring all necessary configurations are in place.")
  @sharedRoute
  finalize is ArmResourceActionAsync<
    RecoveryPlan,
    void,
    ArmResponse<Azure.ResourceManager.ErrorResponse>,
    ServiceGroupAndRequestHeadersParameters
  >
```

**Correlated resource records and operations:**

- [`Microsoft.AzureResilienceManagement/recoveryPlans`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/models/recoveryPlan/recoveryPlan.tsp#L171)
  - Scope: tenant or provider scope
  - Resource instance path: `/providers/Microsoft.Management/serviceGroups/{serviceGroupName}/providers/Microsoft.AzureResilienceManagement/recoveryPlans/{recoveryPlanName}`
  - Operations:
    - [`checkReadiness`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/recoveryPlans.tsp#L299) — `POST` (action)
    - [`checkReadiness`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/recoveryPlans.tsp#L491) — `POST` (action)
    - [`createOrUpdate`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/recoveryPlans.tsp#L45) — `PUT` (createOrUpdate)
    - [`createOrUpdate`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/recoveryPlans.tsp#L96) — `PUT` (createOrUpdate)
    - [`delete`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/recoveryPlans.tsp#L111) — `DELETE` (delete)
    - [`delete`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/recoveryPlans.tsp#L66) — `DELETE` (delete)
    - [`failover`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/recoveryPlans.tsp#L315) — `POST` (action)
    - [`failover`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/recoveryPlans.tsp#L550) — `POST` (action)
    - [`failoverCommit`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/recoveryPlans.tsp#L328) — `POST` (action)
    - [`failoverCommit`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/recoveryPlans.tsp#L561) — `POST` (action)
    - [`fetchRecoveryPoints`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/recoveryPlans.tsp#L535) — `POST` (action)
    - [`finalize`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/recoveryPlans.tsp#L178) — `POST` (action)
    - [`finalize`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/recoveryPlans.tsp#L402) — `POST` (action)
    - [`get`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/recoveryPlans.tsp#L38) — `GET` (read)
    - [`get`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/recoveryPlans.tsp#L92) — `GET` (read)
    - [`list`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/recoveryPlans.tsp#L118) — `GET` (list)
    - [`list`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/recoveryPlans.tsp#L76) — `GET` (list)
    - [`reprotect`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/recoveryPlans.tsp#L356) — `POST` (action)
    - [`reprotect`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/recoveryPlans.tsp#L572) — `POST` (action)
    - [`reprotectOld`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/recoveryPlans.tsp#L341) — `POST` (action)
    - [`restore`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/recoveryPlans.tsp#L520) — `POST` (action)
    - [`testFailover`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/recoveryPlans.tsp#L371) — `POST` (action)
    - [`testFailover`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/recoveryPlans.tsp#L584) — `POST` (action)
    - [`testFailoverCleanup`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/recoveryPlans.tsp#L384) — `POST` (action)
    - [`testFailoverCleanup`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/recoveryPlans.tsp#L595) — `POST` (action)
    - [`update`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/recoveryPlans.tsp#L103) — `PATCH` (update)
    - [`update`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/recoveryPlans.tsp#L55) — `PATCH` (update)
    - [`updateResources`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/recoveryPlans.tsp#L191) — `POST` (action)
    - [`updateResources`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/recoveryPlans.tsp#L413) — `POST` (action)
    - [`validateForFailover`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/recoveryPlans.tsp#L217) — `POST` (action)
    - [`validateForFailover`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/recoveryPlans.tsp#L435) — `POST` (action)
    - [`validateForFailoverCommit`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/recoveryPlans.tsp#L230) — `POST` (action)
    - [`validateForFailoverCommit`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/recoveryPlans.tsp#L446) — `POST` (action)
    - [`validateForOperation`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/recoveryPlans.tsp#L204) — `POST` (action)
    - [`validateForOperation`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/recoveryPlans.tsp#L424) — `POST` (action)
    - [`validateForReprotect`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/recoveryPlans.tsp#L284) — `POST` (action)
    - [`validateForReprotect`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/recoveryPlans.tsp#L479) — `POST` (action)
    - [`validateForReprotectOld`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/recoveryPlans.tsp#L269) — `POST` (action)
    - [`validateForRestore`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/recoveryPlans.tsp#L505) — `POST` (action)
    - [`validateForTestFailover`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/recoveryPlans.tsp#L243) — `POST` (action)
    - [`validateForTestFailover`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/recoveryPlans.tsp#L457) — `POST` (action)
    - [`validateForTestFailoverCleanup`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/recoveryPlans.tsp#L256) — `POST` (action)
    - [`validateForTestFailoverCleanup`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/recoveryPlans.tsp#L468) — `POST` (action)

### LRO-B6B0610C04F65A50

**Operation:** [`Microsoft.AzureResilienceManagement.RecoveryPlanActions.validateForOperation`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/recoveryPlans.tsp#L428)<br>
**Location:** [`specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/recoveryPlans.tsp:428:3`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/recoveryPlans.tsp#L428)<br>
**HTTP:** `POST /providers/Microsoft.Management/serviceGroups/{serviceGroupName}/providers/Microsoft.AzureResilienceManagement/recoveryPlans/{recoveryPlanName}/validateForOperation`<br>
**Diagnostic (warning, default):** The final result type of a long-running POST operation does not match the response. Specify the FinalResult in the LroHeaders parameter to match the response type. For example: 'LroHeaders = ArmLroLocationHeader<FinalResult = ResponseType>'.<br>
**Correlation:** `matched`<br>
**Recommendation (align-lro-final-result):** Preserve the HTTP response contract and existing polling headers. Set the final result to `Azure.ResourceManager.CommonTypes.ErrorResponse` in the 202 LRO response metadata, preferably through the standard async template. For an existing location-header override, use `ArmLroLocationHeader<FinalResult = Azure.ResourceManager.CommonTypes.ErrorResponse>` within the existing `LroHeaders` expression; retain other header intersections. For a low-level response, configure the corresponding accepted/created response header metadata instead of adding an unsupported template argument. Confirm this matches the service's final polling payload, compare emitted OpenAPI and generated SDK poller results, and recompile. This is a suggested, not applied or service-validated, fix.

**Evidence:**

- Resolved LRO final result: `Azure.ResourceManager.ArmResponse<Azure.ResourceManager.CommonTypes.ErrorResponse>`.
- HTTP responses: `202: void`, `200: Azure.ResourceManager.CommonTypes.ErrorResponse`, `*: Azure.ResourceManager.CommonTypes.ErrorResponse`.
- Rule-expected result: `Azure.ResourceManager.CommonTypes.ErrorResponse`.

**Authored declaration:**

```tsp
@route(ServiceGroupRoute)
  @post
  @doc("This action checks if the recovery orchestration plan is eligible for operations like failover and reprotect, ensuring it meets the necessary criteria.")
  @sharedRoute
  validateForOperation is ArmResourceActionAsync<
    RecoveryPlan,
    ValidateForOperationRequest,
    ArmResponse<Azure.ResourceManager.ErrorResponse>,
    ServiceGroupAndRequestHeadersParameters
  >
```

**Correlated resource records and operations:**

- [`Microsoft.AzureResilienceManagement/recoveryPlans`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/models/recoveryPlan/recoveryPlan.tsp#L171)
  - Scope: tenant or provider scope
  - Resource instance path: `/providers/Microsoft.Management/serviceGroups/{serviceGroupName}/providers/Microsoft.AzureResilienceManagement/recoveryPlans/{recoveryPlanName}`
  - Operations:
    - [`checkReadiness`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/recoveryPlans.tsp#L299) — `POST` (action)
    - [`checkReadiness`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/recoveryPlans.tsp#L491) — `POST` (action)
    - [`createOrUpdate`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/recoveryPlans.tsp#L45) — `PUT` (createOrUpdate)
    - [`createOrUpdate`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/recoveryPlans.tsp#L96) — `PUT` (createOrUpdate)
    - [`delete`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/recoveryPlans.tsp#L111) — `DELETE` (delete)
    - [`delete`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/recoveryPlans.tsp#L66) — `DELETE` (delete)
    - [`failover`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/recoveryPlans.tsp#L315) — `POST` (action)
    - [`failover`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/recoveryPlans.tsp#L550) — `POST` (action)
    - [`failoverCommit`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/recoveryPlans.tsp#L328) — `POST` (action)
    - [`failoverCommit`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/recoveryPlans.tsp#L561) — `POST` (action)
    - [`fetchRecoveryPoints`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/recoveryPlans.tsp#L535) — `POST` (action)
    - [`finalize`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/recoveryPlans.tsp#L178) — `POST` (action)
    - [`finalize`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/recoveryPlans.tsp#L402) — `POST` (action)
    - [`get`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/recoveryPlans.tsp#L38) — `GET` (read)
    - [`get`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/recoveryPlans.tsp#L92) — `GET` (read)
    - [`list`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/recoveryPlans.tsp#L118) — `GET` (list)
    - [`list`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/recoveryPlans.tsp#L76) — `GET` (list)
    - [`reprotect`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/recoveryPlans.tsp#L356) — `POST` (action)
    - [`reprotect`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/recoveryPlans.tsp#L572) — `POST` (action)
    - [`reprotectOld`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/recoveryPlans.tsp#L341) — `POST` (action)
    - [`restore`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/recoveryPlans.tsp#L520) — `POST` (action)
    - [`testFailover`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/recoveryPlans.tsp#L371) — `POST` (action)
    - [`testFailover`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/recoveryPlans.tsp#L584) — `POST` (action)
    - [`testFailoverCleanup`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/recoveryPlans.tsp#L384) — `POST` (action)
    - [`testFailoverCleanup`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/recoveryPlans.tsp#L595) — `POST` (action)
    - [`update`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/recoveryPlans.tsp#L103) — `PATCH` (update)
    - [`update`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/recoveryPlans.tsp#L55) — `PATCH` (update)
    - [`updateResources`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/recoveryPlans.tsp#L191) — `POST` (action)
    - [`updateResources`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/recoveryPlans.tsp#L413) — `POST` (action)
    - [`validateForFailover`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/recoveryPlans.tsp#L217) — `POST` (action)
    - [`validateForFailover`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/recoveryPlans.tsp#L435) — `POST` (action)
    - [`validateForFailoverCommit`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/recoveryPlans.tsp#L230) — `POST` (action)
    - [`validateForFailoverCommit`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/recoveryPlans.tsp#L446) — `POST` (action)
    - [`validateForOperation`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/recoveryPlans.tsp#L204) — `POST` (action)
    - [`validateForOperation`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/recoveryPlans.tsp#L424) — `POST` (action)
    - [`validateForReprotect`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/recoveryPlans.tsp#L284) — `POST` (action)
    - [`validateForReprotect`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/recoveryPlans.tsp#L479) — `POST` (action)
    - [`validateForReprotectOld`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/recoveryPlans.tsp#L269) — `POST` (action)
    - [`validateForRestore`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/recoveryPlans.tsp#L505) — `POST` (action)
    - [`validateForTestFailover`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/recoveryPlans.tsp#L243) — `POST` (action)
    - [`validateForTestFailover`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/recoveryPlans.tsp#L457) — `POST` (action)
    - [`validateForTestFailoverCleanup`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/recoveryPlans.tsp#L256) — `POST` (action)
    - [`validateForTestFailoverCleanup`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/recoveryPlans.tsp#L468) — `POST` (action)

### LRO-F7018ABD606A7AAE

**Operation:** [`Microsoft.AzureResilienceManagement.RecoveryPlanActions.checkReadiness`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/recoveryPlans.tsp#L495)<br>
**Location:** [`specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/recoveryPlans.tsp:495:3`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/recoveryPlans.tsp#L495)<br>
**HTTP:** `POST /providers/Microsoft.Management/serviceGroups/{serviceGroupName}/providers/Microsoft.AzureResilienceManagement/recoveryPlans/{recoveryPlanName}/checkReadiness`<br>
**Diagnostic (warning, default):** The final result type of a long-running POST operation does not match the response. Specify the FinalResult in the LroHeaders parameter to match the response type. For example: 'LroHeaders = ArmLroLocationHeader<FinalResult = ResponseType>'.<br>
**Correlation:** `matched`<br>
**Recommendation (align-lro-final-result):** Preserve the HTTP response contract and existing polling headers. Set the final result to `Microsoft.AzureResilienceManagement.RecoveryPlanActionBaseResponse` in the 202 LRO response metadata, preferably through the standard async template. For an existing location-header override, use `ArmLroLocationHeader<FinalResult = Microsoft.AzureResilienceManagement.RecoveryPlanActionBaseResponse>` within the existing `LroHeaders` expression; retain other header intersections. For a low-level response, configure the corresponding accepted/created response header metadata instead of adding an unsupported template argument. Confirm this matches the service's final polling payload, compare emitted OpenAPI and generated SDK poller results, and recompile. This is a suggested, not applied or service-validated, fix.

**Evidence:**

- Resolved LRO final result: `void`.
- HTTP responses: `200: Microsoft.AzureResilienceManagement.RecoveryPlanActionBaseResponse`, `202: void`, `*: Azure.ResourceManager.CommonTypes.ErrorResponse`.
- Rule-expected result: `Microsoft.AzureResilienceManagement.RecoveryPlanActionBaseResponse`.

**Authored declaration:**

```tsp
@route(ServiceGroupRoute)
  @post
  @doc("This action performs the necessary readiness check on the recovery orchestration plan to ensure it is in the desired state and eligible for all recovery actions, including all protected resources.")
  @sharedRoute
  checkReadiness is ArmResourceActionAsync<
    RecoveryPlan,
    void,
    RecoveryPlanActionBaseResponse,
    ServiceGroupAndRequestHeadersParameters,
    LroHeaders = ArmAsyncOperationHeader &
      ArmLroLocationHeader &
      Azure.Core.Foundations.RetryAfterHeader
  >
```

**Correlated resource records and operations:**

- [`Microsoft.AzureResilienceManagement/recoveryPlans`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/models/recoveryPlan/recoveryPlan.tsp#L171)
  - Scope: tenant or provider scope
  - Resource instance path: `/providers/Microsoft.Management/serviceGroups/{serviceGroupName}/providers/Microsoft.AzureResilienceManagement/recoveryPlans/{recoveryPlanName}`
  - Operations:
    - [`checkReadiness`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/recoveryPlans.tsp#L299) — `POST` (action)
    - [`checkReadiness`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/recoveryPlans.tsp#L491) — `POST` (action)
    - [`createOrUpdate`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/recoveryPlans.tsp#L45) — `PUT` (createOrUpdate)
    - [`createOrUpdate`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/recoveryPlans.tsp#L96) — `PUT` (createOrUpdate)
    - [`delete`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/recoveryPlans.tsp#L111) — `DELETE` (delete)
    - [`delete`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/recoveryPlans.tsp#L66) — `DELETE` (delete)
    - [`failover`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/recoveryPlans.tsp#L315) — `POST` (action)
    - [`failover`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/recoveryPlans.tsp#L550) — `POST` (action)
    - [`failoverCommit`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/recoveryPlans.tsp#L328) — `POST` (action)
    - [`failoverCommit`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/recoveryPlans.tsp#L561) — `POST` (action)
    - [`fetchRecoveryPoints`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/recoveryPlans.tsp#L535) — `POST` (action)
    - [`finalize`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/recoveryPlans.tsp#L178) — `POST` (action)
    - [`finalize`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/recoveryPlans.tsp#L402) — `POST` (action)
    - [`get`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/recoveryPlans.tsp#L38) — `GET` (read)
    - [`get`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/recoveryPlans.tsp#L92) — `GET` (read)
    - [`list`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/recoveryPlans.tsp#L118) — `GET` (list)
    - [`list`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/recoveryPlans.tsp#L76) — `GET` (list)
    - [`reprotect`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/recoveryPlans.tsp#L356) — `POST` (action)
    - [`reprotect`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/recoveryPlans.tsp#L572) — `POST` (action)
    - [`reprotectOld`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/recoveryPlans.tsp#L341) — `POST` (action)
    - [`restore`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/recoveryPlans.tsp#L520) — `POST` (action)
    - [`testFailover`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/recoveryPlans.tsp#L371) — `POST` (action)
    - [`testFailover`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/recoveryPlans.tsp#L584) — `POST` (action)
    - [`testFailoverCleanup`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/recoveryPlans.tsp#L384) — `POST` (action)
    - [`testFailoverCleanup`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/recoveryPlans.tsp#L595) — `POST` (action)
    - [`update`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/recoveryPlans.tsp#L103) — `PATCH` (update)
    - [`update`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/recoveryPlans.tsp#L55) — `PATCH` (update)
    - [`updateResources`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/recoveryPlans.tsp#L191) — `POST` (action)
    - [`updateResources`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/recoveryPlans.tsp#L413) — `POST` (action)
    - [`validateForFailover`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/recoveryPlans.tsp#L217) — `POST` (action)
    - [`validateForFailover`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/recoveryPlans.tsp#L435) — `POST` (action)
    - [`validateForFailoverCommit`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/recoveryPlans.tsp#L230) — `POST` (action)
    - [`validateForFailoverCommit`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/recoveryPlans.tsp#L446) — `POST` (action)
    - [`validateForOperation`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/recoveryPlans.tsp#L204) — `POST` (action)
    - [`validateForOperation`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/recoveryPlans.tsp#L424) — `POST` (action)
    - [`validateForReprotect`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/recoveryPlans.tsp#L284) — `POST` (action)
    - [`validateForReprotect`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/recoveryPlans.tsp#L479) — `POST` (action)
    - [`validateForReprotectOld`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/recoveryPlans.tsp#L269) — `POST` (action)
    - [`validateForRestore`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/recoveryPlans.tsp#L505) — `POST` (action)
    - [`validateForTestFailover`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/recoveryPlans.tsp#L243) — `POST` (action)
    - [`validateForTestFailover`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/recoveryPlans.tsp#L457) — `POST` (action)
    - [`validateForTestFailoverCleanup`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/recoveryPlans.tsp#L256) — `POST` (action)
    - [`validateForTestFailoverCleanup`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/recoveryPlans.tsp#L468) — `POST` (action)

### LRO-BE1580CDA902CF8B

**Operation:** [`Microsoft.AzureResilienceManagement.RecoveryPlanActions.validateForRestore`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/recoveryPlans.tsp#L509)<br>
**Location:** [`specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/recoveryPlans.tsp:509:3`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/recoveryPlans.tsp#L509)<br>
**HTTP:** `POST /providers/Microsoft.Management/serviceGroups/{serviceGroupName}/providers/Microsoft.AzureResilienceManagement/recoveryPlans/{recoveryPlanName}/validateForRestore`<br>
**Diagnostic (warning, default):** The final result type of a long-running POST operation does not match the response. Specify the FinalResult in the LroHeaders parameter to match the response type. For example: 'LroHeaders = ArmLroLocationHeader<FinalResult = ResponseType>'.<br>
**Correlation:** `matched`<br>
**Recommendation (align-lro-final-result):** Preserve the HTTP response contract and existing polling headers. Set the final result to `Microsoft.AzureResilienceManagement.RecoveryPlanActionBaseResponse` in the 202 LRO response metadata, preferably through the standard async template. For an existing location-header override, use `ArmLroLocationHeader<FinalResult = Microsoft.AzureResilienceManagement.RecoveryPlanActionBaseResponse>` within the existing `LroHeaders` expression; retain other header intersections. For a low-level response, configure the corresponding accepted/created response header metadata instead of adding an unsupported template argument. Confirm this matches the service's final polling payload, compare emitted OpenAPI and generated SDK poller results, and recompile. This is a suggested, not applied or service-validated, fix.

**Evidence:**

- Resolved LRO final result: `void`.
- HTTP responses: `200: Microsoft.AzureResilienceManagement.RecoveryPlanActionBaseResponse`, `202: void`, `*: Azure.ResourceManager.CommonTypes.ErrorResponse`.
- Rule-expected result: `Microsoft.AzureResilienceManagement.RecoveryPlanActionBaseResponse`.

**Authored declaration:**

```tsp
@added(Versions.v2026_12_30_preview)
  @route(ServiceGroupRoute)
  @post
  @doc("Starts a job to validate restore readiness for the selected included recovery resources. Returns a job acknowledgement, not qualification results. Readiness failures are reported through the job, task, and job resource error details. Omitted request content selects all included resources using policy defaults; request overrides do not modify saved profiles.")
  validateForRestore is ArmResourceActionAsync<
    RecoveryPlan,
    RecoveryPlanRestoreContent,
    RecoveryPlanActionBaseResponse,
    ServiceGroupAndRequestHeadersParameters,
    OptionalRequestBody = true,
    LroHeaders = ArmAsyncOperationHeader &
      ArmLroLocationHeader &
      Azure.Core.Foundations.RetryAfterHeader
  >
```

**Correlated resource records and operations:**

- [`Microsoft.AzureResilienceManagement/recoveryPlans`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/models/recoveryPlan/recoveryPlan.tsp#L171)
  - Scope: tenant or provider scope
  - Resource instance path: `/providers/Microsoft.Management/serviceGroups/{serviceGroupName}/providers/Microsoft.AzureResilienceManagement/recoveryPlans/{recoveryPlanName}`
  - Operations:
    - [`checkReadiness`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/recoveryPlans.tsp#L299) — `POST` (action)
    - [`checkReadiness`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/recoveryPlans.tsp#L491) — `POST` (action)
    - [`createOrUpdate`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/recoveryPlans.tsp#L45) — `PUT` (createOrUpdate)
    - [`createOrUpdate`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/recoveryPlans.tsp#L96) — `PUT` (createOrUpdate)
    - [`delete`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/recoveryPlans.tsp#L111) — `DELETE` (delete)
    - [`delete`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/recoveryPlans.tsp#L66) — `DELETE` (delete)
    - [`failover`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/recoveryPlans.tsp#L315) — `POST` (action)
    - [`failover`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/recoveryPlans.tsp#L550) — `POST` (action)
    - [`failoverCommit`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/recoveryPlans.tsp#L328) — `POST` (action)
    - [`failoverCommit`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/recoveryPlans.tsp#L561) — `POST` (action)
    - [`fetchRecoveryPoints`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/recoveryPlans.tsp#L535) — `POST` (action)
    - [`finalize`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/recoveryPlans.tsp#L178) — `POST` (action)
    - [`finalize`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/recoveryPlans.tsp#L402) — `POST` (action)
    - [`get`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/recoveryPlans.tsp#L38) — `GET` (read)
    - [`get`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/recoveryPlans.tsp#L92) — `GET` (read)
    - [`list`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/recoveryPlans.tsp#L118) — `GET` (list)
    - [`list`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/recoveryPlans.tsp#L76) — `GET` (list)
    - [`reprotect`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/recoveryPlans.tsp#L356) — `POST` (action)
    - [`reprotect`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/recoveryPlans.tsp#L572) — `POST` (action)
    - [`reprotectOld`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/recoveryPlans.tsp#L341) — `POST` (action)
    - [`restore`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/recoveryPlans.tsp#L520) — `POST` (action)
    - [`testFailover`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/recoveryPlans.tsp#L371) — `POST` (action)
    - [`testFailover`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/recoveryPlans.tsp#L584) — `POST` (action)
    - [`testFailoverCleanup`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/recoveryPlans.tsp#L384) — `POST` (action)
    - [`testFailoverCleanup`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/recoveryPlans.tsp#L595) — `POST` (action)
    - [`update`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/recoveryPlans.tsp#L103) — `PATCH` (update)
    - [`update`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/recoveryPlans.tsp#L55) — `PATCH` (update)
    - [`updateResources`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/recoveryPlans.tsp#L191) — `POST` (action)
    - [`updateResources`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/recoveryPlans.tsp#L413) — `POST` (action)
    - [`validateForFailover`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/recoveryPlans.tsp#L217) — `POST` (action)
    - [`validateForFailover`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/recoveryPlans.tsp#L435) — `POST` (action)
    - [`validateForFailoverCommit`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/recoveryPlans.tsp#L230) — `POST` (action)
    - [`validateForFailoverCommit`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/recoveryPlans.tsp#L446) — `POST` (action)
    - [`validateForOperation`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/recoveryPlans.tsp#L204) — `POST` (action)
    - [`validateForOperation`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/recoveryPlans.tsp#L424) — `POST` (action)
    - [`validateForReprotect`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/recoveryPlans.tsp#L284) — `POST` (action)
    - [`validateForReprotect`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/recoveryPlans.tsp#L479) — `POST` (action)
    - [`validateForReprotectOld`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/recoveryPlans.tsp#L269) — `POST` (action)
    - [`validateForRestore`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/recoveryPlans.tsp#L505) — `POST` (action)
    - [`validateForTestFailover`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/recoveryPlans.tsp#L243) — `POST` (action)
    - [`validateForTestFailover`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/recoveryPlans.tsp#L457) — `POST` (action)
    - [`validateForTestFailoverCleanup`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/recoveryPlans.tsp#L256) — `POST` (action)
    - [`validateForTestFailoverCleanup`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/recoveryPlans.tsp#L468) — `POST` (action)

### LRO-E9EAC76D85C668EB

**Operation:** [`Microsoft.AzureResilienceManagement.RecoveryPlanActions.restore`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/recoveryPlans.tsp#L524)<br>
**Location:** [`specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/recoveryPlans.tsp:524:3`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/recoveryPlans.tsp#L524)<br>
**HTTP:** `POST /providers/Microsoft.Management/serviceGroups/{serviceGroupName}/providers/Microsoft.AzureResilienceManagement/recoveryPlans/{recoveryPlanName}/restore`<br>
**Diagnostic (warning, default):** The final result type of a long-running POST operation does not match the response. Specify the FinalResult in the LroHeaders parameter to match the response type. For example: 'LroHeaders = ArmLroLocationHeader<FinalResult = ResponseType>'.<br>
**Correlation:** `matched`<br>
**Recommendation (align-lro-final-result):** Preserve the HTTP response contract and existing polling headers. Set the final result to `Microsoft.AzureResilienceManagement.RecoveryPlanActionBaseResponse` in the 202 LRO response metadata, preferably through the standard async template. For an existing location-header override, use `ArmLroLocationHeader<FinalResult = Microsoft.AzureResilienceManagement.RecoveryPlanActionBaseResponse>` within the existing `LroHeaders` expression; retain other header intersections. For a low-level response, configure the corresponding accepted/created response header metadata instead of adding an unsupported template argument. Confirm this matches the service's final polling payload, compare emitted OpenAPI and generated SDK poller results, and recompile. This is a suggested, not applied or service-validated, fix.

**Evidence:**

- Resolved LRO final result: `void`.
- HTTP responses: `200: Microsoft.AzureResilienceManagement.RecoveryPlanActionBaseResponse`, `202: void`, `*: Azure.ResourceManager.CommonTypes.ErrorResponse`.
- Rule-expected result: `Microsoft.AzureResilienceManagement.RecoveryPlanActionBaseResponse`.

**Authored declaration:**

```tsp
@added(Versions.v2026_12_30_preview)
  @route(ServiceGroupRoute)
  @post
  @doc("Starts a restore job for the selected included recovery resources. Omitted request content selects all included resources using policy defaults. Recovery point selections and policy overrides apply only to this request and do not modify saved profiles.")
  restore is ArmResourceActionAsync<
    RecoveryPlan,
    RecoveryPlanRestoreContent,
    RecoveryPlanActionBaseResponse,
    ServiceGroupAndRequestHeadersParameters,
    OptionalRequestBody = true,
    LroHeaders = ArmAsyncOperationHeader &
      ArmLroLocationHeader &
      Azure.Core.Foundations.RetryAfterHeader
  >
```

**Correlated resource records and operations:**

- [`Microsoft.AzureResilienceManagement/recoveryPlans`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/models/recoveryPlan/recoveryPlan.tsp#L171)
  - Scope: tenant or provider scope
  - Resource instance path: `/providers/Microsoft.Management/serviceGroups/{serviceGroupName}/providers/Microsoft.AzureResilienceManagement/recoveryPlans/{recoveryPlanName}`
  - Operations:
    - [`checkReadiness`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/recoveryPlans.tsp#L299) — `POST` (action)
    - [`checkReadiness`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/recoveryPlans.tsp#L491) — `POST` (action)
    - [`createOrUpdate`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/recoveryPlans.tsp#L45) — `PUT` (createOrUpdate)
    - [`createOrUpdate`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/recoveryPlans.tsp#L96) — `PUT` (createOrUpdate)
    - [`delete`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/recoveryPlans.tsp#L111) — `DELETE` (delete)
    - [`delete`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/recoveryPlans.tsp#L66) — `DELETE` (delete)
    - [`failover`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/recoveryPlans.tsp#L315) — `POST` (action)
    - [`failover`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/recoveryPlans.tsp#L550) — `POST` (action)
    - [`failoverCommit`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/recoveryPlans.tsp#L328) — `POST` (action)
    - [`failoverCommit`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/recoveryPlans.tsp#L561) — `POST` (action)
    - [`fetchRecoveryPoints`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/recoveryPlans.tsp#L535) — `POST` (action)
    - [`finalize`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/recoveryPlans.tsp#L178) — `POST` (action)
    - [`finalize`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/recoveryPlans.tsp#L402) — `POST` (action)
    - [`get`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/recoveryPlans.tsp#L38) — `GET` (read)
    - [`get`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/recoveryPlans.tsp#L92) — `GET` (read)
    - [`list`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/recoveryPlans.tsp#L118) — `GET` (list)
    - [`list`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/recoveryPlans.tsp#L76) — `GET` (list)
    - [`reprotect`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/recoveryPlans.tsp#L356) — `POST` (action)
    - [`reprotect`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/recoveryPlans.tsp#L572) — `POST` (action)
    - [`reprotectOld`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/recoveryPlans.tsp#L341) — `POST` (action)
    - [`restore`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/recoveryPlans.tsp#L520) — `POST` (action)
    - [`testFailover`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/recoveryPlans.tsp#L371) — `POST` (action)
    - [`testFailover`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/recoveryPlans.tsp#L584) — `POST` (action)
    - [`testFailoverCleanup`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/recoveryPlans.tsp#L384) — `POST` (action)
    - [`testFailoverCleanup`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/recoveryPlans.tsp#L595) — `POST` (action)
    - [`update`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/recoveryPlans.tsp#L103) — `PATCH` (update)
    - [`update`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/recoveryPlans.tsp#L55) — `PATCH` (update)
    - [`updateResources`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/recoveryPlans.tsp#L191) — `POST` (action)
    - [`updateResources`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/recoveryPlans.tsp#L413) — `POST` (action)
    - [`validateForFailover`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/recoveryPlans.tsp#L217) — `POST` (action)
    - [`validateForFailover`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/recoveryPlans.tsp#L435) — `POST` (action)
    - [`validateForFailoverCommit`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/recoveryPlans.tsp#L230) — `POST` (action)
    - [`validateForFailoverCommit`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/recoveryPlans.tsp#L446) — `POST` (action)
    - [`validateForOperation`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/recoveryPlans.tsp#L204) — `POST` (action)
    - [`validateForOperation`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/recoveryPlans.tsp#L424) — `POST` (action)
    - [`validateForReprotect`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/recoveryPlans.tsp#L284) — `POST` (action)
    - [`validateForReprotect`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/recoveryPlans.tsp#L479) — `POST` (action)
    - [`validateForReprotectOld`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/recoveryPlans.tsp#L269) — `POST` (action)
    - [`validateForRestore`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/recoveryPlans.tsp#L505) — `POST` (action)
    - [`validateForTestFailover`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/recoveryPlans.tsp#L243) — `POST` (action)
    - [`validateForTestFailover`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/recoveryPlans.tsp#L457) — `POST` (action)
    - [`validateForTestFailoverCleanup`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/recoveryPlans.tsp#L256) — `POST` (action)
    - [`validateForTestFailoverCleanup`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/recoveryPlans.tsp#L468) — `POST` (action)

### LRO-19625CF427CB602D

**Operation:** [`Microsoft.AzureResilienceManagement.RecoveryPlanActions.fetchRecoveryPoints`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/recoveryPlans.tsp#L539)<br>
**Location:** [`specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/recoveryPlans.tsp:539:3`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/recoveryPlans.tsp#L539)<br>
**HTTP:** `POST /providers/Microsoft.Management/serviceGroups/{serviceGroupName}/providers/Microsoft.AzureResilienceManagement/recoveryPlans/{recoveryPlanName}/fetchRecoveryPoints`<br>
**Diagnostic (warning, default):** The final result type of a long-running POST operation does not match the response. Specify the FinalResult in the LroHeaders parameter to match the response type. For example: 'LroHeaders = ArmLroLocationHeader<FinalResult = ResponseType>'.<br>
**Correlation:** `matched`<br>
**Recommendation (align-lro-final-result):** Preserve the HTTP response contract and existing polling headers. Set the final result to `Microsoft.AzureResilienceManagement.FetchRecoveryPointsResult` in the 202 LRO response metadata, preferably through the standard async template. For an existing location-header override, use `ArmLroLocationHeader<FinalResult = Microsoft.AzureResilienceManagement.FetchRecoveryPointsResult>` within the existing `LroHeaders` expression; retain other header intersections. For a low-level response, configure the corresponding accepted/created response header metadata instead of adding an unsupported template argument. Confirm this matches the service's final polling payload, compare emitted OpenAPI and generated SDK poller results, and recompile. This is a suggested, not applied or service-validated, fix.

**Evidence:**

- Resolved LRO final result: `void`.
- HTTP responses: `200: Microsoft.AzureResilienceManagement.FetchRecoveryPointsResult`, `202: void`, `*: Azure.ResourceManager.CommonTypes.ErrorResponse`.
- Rule-expected result: `Microsoft.AzureResilienceManagement.FetchRecoveryPointsResult`.

**Authored declaration:**

```tsp
@added(Versions.v2026_12_30_preview)
  @route(ServiceGroupRoute)
  @post
  @doc("Fetches the recovery point selected for each selected recovery resource using the effective recovery point policy. Request policy overrides apply only to this request and do not modify saved profiles. The final result of the long-running operation contains the selected recovery points.")
  fetchRecoveryPoints is ArmResourceActionAsync<
    RecoveryPlan,
    FetchRecoveryPointsRequest,
    FetchRecoveryPointsResult,
    ServiceGroupAndRequestHeadersParameters,
    OptionalRequestBody = true,
    LroHeaders = ArmAsyncOperationHeader &
      ArmLroLocationHeader &
      Azure.Core.Foundations.RetryAfterHeader
  >
```

**Correlated resource records and operations:**

- [`Microsoft.AzureResilienceManagement/recoveryPlans`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/models/recoveryPlan/recoveryPlan.tsp#L171)
  - Scope: tenant or provider scope
  - Resource instance path: `/providers/Microsoft.Management/serviceGroups/{serviceGroupName}/providers/Microsoft.AzureResilienceManagement/recoveryPlans/{recoveryPlanName}`
  - Operations:
    - [`checkReadiness`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/recoveryPlans.tsp#L299) — `POST` (action)
    - [`checkReadiness`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/recoveryPlans.tsp#L491) — `POST` (action)
    - [`createOrUpdate`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/recoveryPlans.tsp#L45) — `PUT` (createOrUpdate)
    - [`createOrUpdate`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/recoveryPlans.tsp#L96) — `PUT` (createOrUpdate)
    - [`delete`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/recoveryPlans.tsp#L111) — `DELETE` (delete)
    - [`delete`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/recoveryPlans.tsp#L66) — `DELETE` (delete)
    - [`failover`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/recoveryPlans.tsp#L315) — `POST` (action)
    - [`failover`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/recoveryPlans.tsp#L550) — `POST` (action)
    - [`failoverCommit`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/recoveryPlans.tsp#L328) — `POST` (action)
    - [`failoverCommit`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/recoveryPlans.tsp#L561) — `POST` (action)
    - [`fetchRecoveryPoints`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/recoveryPlans.tsp#L535) — `POST` (action)
    - [`finalize`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/recoveryPlans.tsp#L178) — `POST` (action)
    - [`finalize`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/recoveryPlans.tsp#L402) — `POST` (action)
    - [`get`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/recoveryPlans.tsp#L38) — `GET` (read)
    - [`get`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/recoveryPlans.tsp#L92) — `GET` (read)
    - [`list`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/recoveryPlans.tsp#L118) — `GET` (list)
    - [`list`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/recoveryPlans.tsp#L76) — `GET` (list)
    - [`reprotect`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/recoveryPlans.tsp#L356) — `POST` (action)
    - [`reprotect`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/recoveryPlans.tsp#L572) — `POST` (action)
    - [`reprotectOld`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/recoveryPlans.tsp#L341) — `POST` (action)
    - [`restore`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/recoveryPlans.tsp#L520) — `POST` (action)
    - [`testFailover`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/recoveryPlans.tsp#L371) — `POST` (action)
    - [`testFailover`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/recoveryPlans.tsp#L584) — `POST` (action)
    - [`testFailoverCleanup`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/recoveryPlans.tsp#L384) — `POST` (action)
    - [`testFailoverCleanup`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/recoveryPlans.tsp#L595) — `POST` (action)
    - [`update`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/recoveryPlans.tsp#L103) — `PATCH` (update)
    - [`update`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/recoveryPlans.tsp#L55) — `PATCH` (update)
    - [`updateResources`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/recoveryPlans.tsp#L191) — `POST` (action)
    - [`updateResources`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/recoveryPlans.tsp#L413) — `POST` (action)
    - [`validateForFailover`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/recoveryPlans.tsp#L217) — `POST` (action)
    - [`validateForFailover`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/recoveryPlans.tsp#L435) — `POST` (action)
    - [`validateForFailoverCommit`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/recoveryPlans.tsp#L230) — `POST` (action)
    - [`validateForFailoverCommit`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/recoveryPlans.tsp#L446) — `POST` (action)
    - [`validateForOperation`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/recoveryPlans.tsp#L204) — `POST` (action)
    - [`validateForOperation`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/recoveryPlans.tsp#L424) — `POST` (action)
    - [`validateForReprotect`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/recoveryPlans.tsp#L284) — `POST` (action)
    - [`validateForReprotect`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/recoveryPlans.tsp#L479) — `POST` (action)
    - [`validateForReprotectOld`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/recoveryPlans.tsp#L269) — `POST` (action)
    - [`validateForRestore`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/recoveryPlans.tsp#L505) — `POST` (action)
    - [`validateForTestFailover`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/recoveryPlans.tsp#L243) — `POST` (action)
    - [`validateForTestFailover`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/recoveryPlans.tsp#L457) — `POST` (action)
    - [`validateForTestFailoverCleanup`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/recoveryPlans.tsp#L256) — `POST` (action)
    - [`validateForTestFailoverCleanup`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/recoveryPlans.tsp#L468) — `POST` (action)

### LRO-49EEB362328DA2A8

**Operation:** [`Microsoft.AzureResilienceManagement.RecoveryJobsOld.cancelOld`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/recoveryPlans.tsp#L671)<br>
**Location:** [`specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/recoveryPlans.tsp:671:3`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/recoveryPlans.tsp#L671)<br>
**HTTP:** `POST /providers/Microsoft.Management/serviceGroups/{serviceGroupName}/providers/Microsoft.AzureResilienceManagement/recoveryPlans/{recoveryPlanName}/recoveryJobs/{recoveryJobName}/cancelOld`<br>
**Diagnostic (warning, default):** The final result type of a long-running POST operation does not match the response. Specify the FinalResult in the LroHeaders parameter to match the response type. For example: 'LroHeaders = ArmLroLocationHeader<FinalResult = ResponseType>'.<br>
**Correlation:** `matched`<br>
**Recommendation (align-lro-final-result):** Preserve the HTTP response contract and existing polling headers. Set the final result to `Azure.ResourceManager.CommonTypes.ErrorResponse` in the 202 LRO response metadata, preferably through the standard async template. For an existing location-header override, use `ArmLroLocationHeader<FinalResult = Azure.ResourceManager.CommonTypes.ErrorResponse>` within the existing `LroHeaders` expression; retain other header intersections. For a low-level response, configure the corresponding accepted/created response header metadata instead of adding an unsupported template argument. Confirm this matches the service's final polling payload, compare emitted OpenAPI and generated SDK poller results, and recompile. This is a suggested, not applied or service-validated, fix.

**Evidence:**

- Resolved LRO final result: `Azure.ResourceManager.ArmResponse<Azure.ResourceManager.CommonTypes.ErrorResponse>`.
- HTTP responses: `202: void`, `200: Azure.ResourceManager.CommonTypes.ErrorResponse`, `*: Azure.ResourceManager.CommonTypes.ErrorResponse`.
- Rule-expected result: `Azure.ResourceManager.CommonTypes.ErrorResponse`.

**Authored declaration:**

```tsp
#deprecated "API versions 2025-02-01-preview through 2026-08-31-preview are deprecated. Use 2026-09-30-preview or a later supported API version."
  @route(ServiceGroupRoute)
  @post
  @doc("This action attempts to cancel the ongoing recovery orchestration job. Deprecated: API versions 2025-02-01-preview through 2026-08-31-preview are deprecated. Use 2026-09-30-preview or a later supported API version.")
  @removed(Versions.v2026_03_01_preview)
  @renamedFrom(Versions.v2026_03_01_preview, "cancel")
  @sharedRoute
  @summary("Deprecated API version. Use 2026-09-30-preview or a later supported API version.")
  cancelOld is ArmResourceActionAsync<
    RecoveryJob,
    void,
    ArmResponse<Azure.ResourceManager.ErrorResponse>,
    ServiceGroupAndRequestHeadersParameters
  >
```

**Correlated resource records and operations:**

- [`Microsoft.AzureResilienceManagement/recoveryPlans/recoveryJobs`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/models/recoveryPlan/recoveryJob.tsp#L28)
  - Scope: tenant or provider scope
  - Resource instance path: `/providers/Microsoft.Management/serviceGroups/{serviceGroupName}/providers/Microsoft.AzureResilienceManagement/recoveryPlans/{recoveryPlanName}/recoveryJobs/{recoveryJobName}`
  - Operations:
    - [`cancel`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/recoveryPlans.tsp#L678) — `POST` (action)
    - [`cancel`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/recoveryPlans.tsp#L747) — `POST` (action)
    - [`cancelOld`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/recoveryPlans.tsp#L663) — `POST` (action)
    - [`get`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/recoveryPlans.tsp#L649) — `GET` (read)
    - [`get`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/recoveryPlans.tsp#L739) — `GET` (read)
    - [`list`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/recoveryPlans.tsp#L656) — `GET` (list)
    - [`list`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/recoveryPlans.tsp#L743) — `GET` (list)
    - [`resume`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/recoveryPlans.tsp#L707) — `POST` (action)
    - [`resume`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/recoveryPlans.tsp#L758) — `POST` (action)
    - [`resumeOld`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/recoveryPlans.tsp#L692) — `POST` (action)
    - [`retry`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/recoveryPlans.tsp#L721) — `POST` (action)
    - [`retry`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/recoveryPlans.tsp#L769) — `POST` (action)

### LRO-EAA6C77C28A337DB

**Operation:** [`Microsoft.AzureResilienceManagement.RecoveryJobsOld.resumeOld`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/recoveryPlans.tsp#L700)<br>
**Location:** [`specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/recoveryPlans.tsp:700:3`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/recoveryPlans.tsp#L700)<br>
**HTTP:** `POST /providers/Microsoft.Management/serviceGroups/{serviceGroupName}/providers/Microsoft.AzureResilienceManagement/recoveryPlans/{recoveryPlanName}/recoveryJobs/{recoveryJobName}/resumeOld`<br>
**Diagnostic (warning, default):** The final result type of a long-running POST operation does not match the response. Specify the FinalResult in the LroHeaders parameter to match the response type. For example: 'LroHeaders = ArmLroLocationHeader<FinalResult = ResponseType>'.<br>
**Correlation:** `matched`<br>
**Recommendation (align-lro-final-result):** Preserve the HTTP response contract and existing polling headers. Set the final result to `Azure.ResourceManager.CommonTypes.ErrorResponse` in the 202 LRO response metadata, preferably through the standard async template. For an existing location-header override, use `ArmLroLocationHeader<FinalResult = Azure.ResourceManager.CommonTypes.ErrorResponse>` within the existing `LroHeaders` expression; retain other header intersections. For a low-level response, configure the corresponding accepted/created response header metadata instead of adding an unsupported template argument. Confirm this matches the service's final polling payload, compare emitted OpenAPI and generated SDK poller results, and recompile. This is a suggested, not applied or service-validated, fix.

**Evidence:**

- Resolved LRO final result: `Azure.ResourceManager.ArmResponse<Azure.ResourceManager.CommonTypes.ErrorResponse>`.
- HTTP responses: `202: void`, `200: Azure.ResourceManager.CommonTypes.ErrorResponse`, `*: Azure.ResourceManager.CommonTypes.ErrorResponse`.
- Rule-expected result: `Azure.ResourceManager.CommonTypes.ErrorResponse`.

**Authored declaration:**

```tsp
#deprecated "API versions 2025-02-01-preview through 2026-08-31-preview are deprecated. Use 2026-09-30-preview or a later supported API version."
  @route(ServiceGroupRoute)
  @post
  @doc("This action resumes the ongoing recovery orchestration job that was paused for required user intervention. Deprecated: API versions 2025-02-01-preview through 2026-08-31-preview are deprecated. Use 2026-09-30-preview or a later supported API version.")
  @removed(Versions.v2026_03_01_preview)
  @renamedFrom(Versions.v2026_03_01_preview, "resume")
  @sharedRoute
  @summary("Deprecated API version. Use 2026-09-30-preview or a later supported API version.")
  resumeOld is ArmResourceActionAsync<
    RecoveryJob,
    void,
    ArmResponse<Azure.ResourceManager.ErrorResponse>,
    ServiceGroupAndRequestHeadersParameters
  >
```

**Correlated resource records and operations:**

- [`Microsoft.AzureResilienceManagement/recoveryPlans/recoveryJobs`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/models/recoveryPlan/recoveryJob.tsp#L28)
  - Scope: tenant or provider scope
  - Resource instance path: `/providers/Microsoft.Management/serviceGroups/{serviceGroupName}/providers/Microsoft.AzureResilienceManagement/recoveryPlans/{recoveryPlanName}/recoveryJobs/{recoveryJobName}`
  - Operations:
    - [`cancel`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/recoveryPlans.tsp#L678) — `POST` (action)
    - [`cancel`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/recoveryPlans.tsp#L747) — `POST` (action)
    - [`cancelOld`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/recoveryPlans.tsp#L663) — `POST` (action)
    - [`get`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/recoveryPlans.tsp#L649) — `GET` (read)
    - [`get`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/recoveryPlans.tsp#L739) — `GET` (read)
    - [`list`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/recoveryPlans.tsp#L656) — `GET` (list)
    - [`list`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/recoveryPlans.tsp#L743) — `GET` (list)
    - [`resume`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/recoveryPlans.tsp#L707) — `POST` (action)
    - [`resume`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/recoveryPlans.tsp#L758) — `POST` (action)
    - [`resumeOld`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/recoveryPlans.tsp#L692) — `POST` (action)
    - [`retry`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/recoveryPlans.tsp#L721) — `POST` (action)
    - [`retry`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/recoveryPlans.tsp#L769) — `POST` (action)

### LRO-2E3351EEB1D89DC4

**Operation:** [`Microsoft.AzureResilienceManagement.RecoveryJobs.cancel`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/recoveryPlans.tsp#L751)<br>
**Location:** [`specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/recoveryPlans.tsp:751:3`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/recoveryPlans.tsp#L751)<br>
**HTTP:** `POST /providers/Microsoft.Management/serviceGroups/{serviceGroupName}/providers/Microsoft.AzureResilienceManagement/recoveryPlans/{recoveryPlanName}/recoveryJobs/{recoveryJobName}/cancel`<br>
**Diagnostic (warning, default):** The final result type of a long-running POST operation does not match the response. Specify the FinalResult in the LroHeaders parameter to match the response type. For example: 'LroHeaders = ArmLroLocationHeader<FinalResult = ResponseType>'.<br>
**Correlation:** `matched`<br>
**Recommendation (align-lro-final-result):** Preserve the HTTP response contract and existing polling headers. Set the final result to `Azure.ResourceManager.CommonTypes.ErrorResponse` in the 202 LRO response metadata, preferably through the standard async template. For an existing location-header override, use `ArmLroLocationHeader<FinalResult = Azure.ResourceManager.CommonTypes.ErrorResponse>` within the existing `LroHeaders` expression; retain other header intersections. For a low-level response, configure the corresponding accepted/created response header metadata instead of adding an unsupported template argument. Confirm this matches the service's final polling payload, compare emitted OpenAPI and generated SDK poller results, and recompile. This is a suggested, not applied or service-validated, fix.

**Evidence:**

- Resolved LRO final result: `Azure.ResourceManager.ArmResponse<Azure.ResourceManager.CommonTypes.ErrorResponse>`.
- HTTP responses: `202: void`, `200: Azure.ResourceManager.CommonTypes.ErrorResponse`, `*: Azure.ResourceManager.CommonTypes.ErrorResponse`.
- Rule-expected result: `Azure.ResourceManager.CommonTypes.ErrorResponse`.

**Authored declaration:**

```tsp
@route(ServiceGroupRoute)
  @post
  @doc("This action attempts to cancel the ongoing recovery orchestration job.")
  @sharedRoute
  cancel is ArmResourceActionAsync<
    RecoveryJob,
    RecoveryActionRequest,
    ArmResponse<Azure.ResourceManager.ErrorResponse>,
    ServiceGroupAndRequestHeadersParameters
  >
```

**Correlated resource records and operations:**

- [`Microsoft.AzureResilienceManagement/recoveryPlans/recoveryJobs`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/models/recoveryPlan/recoveryJob.tsp#L28)
  - Scope: tenant or provider scope
  - Resource instance path: `/providers/Microsoft.Management/serviceGroups/{serviceGroupName}/providers/Microsoft.AzureResilienceManagement/recoveryPlans/{recoveryPlanName}/recoveryJobs/{recoveryJobName}`
  - Operations:
    - [`cancel`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/recoveryPlans.tsp#L678) — `POST` (action)
    - [`cancel`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/recoveryPlans.tsp#L747) — `POST` (action)
    - [`cancelOld`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/recoveryPlans.tsp#L663) — `POST` (action)
    - [`get`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/recoveryPlans.tsp#L649) — `GET` (read)
    - [`get`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/recoveryPlans.tsp#L739) — `GET` (read)
    - [`list`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/recoveryPlans.tsp#L656) — `GET` (list)
    - [`list`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/recoveryPlans.tsp#L743) — `GET` (list)
    - [`resume`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/recoveryPlans.tsp#L707) — `POST` (action)
    - [`resume`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/recoveryPlans.tsp#L758) — `POST` (action)
    - [`resumeOld`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/recoveryPlans.tsp#L692) — `POST` (action)
    - [`retry`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/recoveryPlans.tsp#L721) — `POST` (action)
    - [`retry`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/recoveryPlans.tsp#L769) — `POST` (action)

### LRO-05505F0ECC1B3754

**Operation:** [`Microsoft.AzureResilienceManagement.RecoveryJobs.resume`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/recoveryPlans.tsp#L762)<br>
**Location:** [`specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/recoveryPlans.tsp:762:3`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/recoveryPlans.tsp#L762)<br>
**HTTP:** `POST /providers/Microsoft.Management/serviceGroups/{serviceGroupName}/providers/Microsoft.AzureResilienceManagement/recoveryPlans/{recoveryPlanName}/recoveryJobs/{recoveryJobName}/resume`<br>
**Diagnostic (warning, default):** The final result type of a long-running POST operation does not match the response. Specify the FinalResult in the LroHeaders parameter to match the response type. For example: 'LroHeaders = ArmLroLocationHeader<FinalResult = ResponseType>'.<br>
**Correlation:** `matched`<br>
**Recommendation (align-lro-final-result):** Preserve the HTTP response contract and existing polling headers. Set the final result to `Azure.ResourceManager.CommonTypes.ErrorResponse` in the 202 LRO response metadata, preferably through the standard async template. For an existing location-header override, use `ArmLroLocationHeader<FinalResult = Azure.ResourceManager.CommonTypes.ErrorResponse>` within the existing `LroHeaders` expression; retain other header intersections. For a low-level response, configure the corresponding accepted/created response header metadata instead of adding an unsupported template argument. Confirm this matches the service's final polling payload, compare emitted OpenAPI and generated SDK poller results, and recompile. This is a suggested, not applied or service-validated, fix.

**Evidence:**

- Resolved LRO final result: `Azure.ResourceManager.ArmResponse<Azure.ResourceManager.CommonTypes.ErrorResponse>`.
- HTTP responses: `202: void`, `200: Azure.ResourceManager.CommonTypes.ErrorResponse`, `*: Azure.ResourceManager.CommonTypes.ErrorResponse`.
- Rule-expected result: `Azure.ResourceManager.CommonTypes.ErrorResponse`.

**Authored declaration:**

```tsp
@route(ServiceGroupRoute)
  @post
  @doc("This action resumes the ongoing recovery orchestration job that was paused for required user intervention.")
  @sharedRoute
  resume is ArmResourceActionAsync<
    RecoveryJob,
    RecoveryActionRequest,
    ArmResponse<Azure.ResourceManager.ErrorResponse>,
    ServiceGroupAndRequestHeadersParameters
  >
```

**Correlated resource records and operations:**

- [`Microsoft.AzureResilienceManagement/recoveryPlans/recoveryJobs`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/models/recoveryPlan/recoveryJob.tsp#L28)
  - Scope: tenant or provider scope
  - Resource instance path: `/providers/Microsoft.Management/serviceGroups/{serviceGroupName}/providers/Microsoft.AzureResilienceManagement/recoveryPlans/{recoveryPlanName}/recoveryJobs/{recoveryJobName}`
  - Operations:
    - [`cancel`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/recoveryPlans.tsp#L678) — `POST` (action)
    - [`cancel`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/recoveryPlans.tsp#L747) — `POST` (action)
    - [`cancelOld`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/recoveryPlans.tsp#L663) — `POST` (action)
    - [`get`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/recoveryPlans.tsp#L649) — `GET` (read)
    - [`get`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/recoveryPlans.tsp#L739) — `GET` (read)
    - [`list`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/recoveryPlans.tsp#L656) — `GET` (list)
    - [`list`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/recoveryPlans.tsp#L743) — `GET` (list)
    - [`resume`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/recoveryPlans.tsp#L707) — `POST` (action)
    - [`resume`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/recoveryPlans.tsp#L758) — `POST` (action)
    - [`resumeOld`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/recoveryPlans.tsp#L692) — `POST` (action)
    - [`retry`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/recoveryPlans.tsp#L721) — `POST` (action)
    - [`retry`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/recoveryPlans.tsp#L769) — `POST` (action)

### LRO-439F039DDC001CC2

**Operation:** [`Microsoft.AzureResilienceManagement.RecoveryJobs.retry`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/recoveryPlans.tsp#L773)<br>
**Location:** [`specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/recoveryPlans.tsp:773:3`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/recoveryPlans.tsp#L773)<br>
**HTTP:** `POST /providers/Microsoft.Management/serviceGroups/{serviceGroupName}/providers/Microsoft.AzureResilienceManagement/recoveryPlans/{recoveryPlanName}/recoveryJobs/{recoveryJobName}/retry`<br>
**Diagnostic (warning, default):** The final result type of a long-running POST operation does not match the response. Specify the FinalResult in the LroHeaders parameter to match the response type. For example: 'LroHeaders = ArmLroLocationHeader<FinalResult = ResponseType>'.<br>
**Correlation:** `matched`<br>
**Recommendation (align-lro-final-result):** Preserve the HTTP response contract and existing polling headers. Set the final result to `Azure.ResourceManager.CommonTypes.ErrorResponse` in the 202 LRO response metadata, preferably through the standard async template. For an existing location-header override, use `ArmLroLocationHeader<FinalResult = Azure.ResourceManager.CommonTypes.ErrorResponse>` within the existing `LroHeaders` expression; retain other header intersections. For a low-level response, configure the corresponding accepted/created response header metadata instead of adding an unsupported template argument. Confirm this matches the service's final polling payload, compare emitted OpenAPI and generated SDK poller results, and recompile. This is a suggested, not applied or service-validated, fix.

**Evidence:**

- Resolved LRO final result: `Azure.ResourceManager.ArmResponse<Azure.ResourceManager.CommonTypes.ErrorResponse>`.
- HTTP responses: `202: void`, `200: Azure.ResourceManager.CommonTypes.ErrorResponse`, `*: Azure.ResourceManager.CommonTypes.ErrorResponse`.
- Rule-expected result: `Azure.ResourceManager.CommonTypes.ErrorResponse`.

**Authored declaration:**

```tsp
@route(ServiceGroupRoute)
  @post
  @doc("This action retries the ongoing recovery orchestration job for resources that failed in previous attempts.")
  @sharedRoute
  retry is ArmResourceActionAsync<
    RecoveryJob,
    void,
    ArmResponse<Azure.ResourceManager.ErrorResponse>,
    ServiceGroupAndRequestHeadersParameters
  >
```

**Correlated resource records and operations:**

- [`Microsoft.AzureResilienceManagement/recoveryPlans/recoveryJobs`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/models/recoveryPlan/recoveryJob.tsp#L28)
  - Scope: tenant or provider scope
  - Resource instance path: `/providers/Microsoft.Management/serviceGroups/{serviceGroupName}/providers/Microsoft.AzureResilienceManagement/recoveryPlans/{recoveryPlanName}/recoveryJobs/{recoveryJobName}`
  - Operations:
    - [`cancel`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/recoveryPlans.tsp#L678) — `POST` (action)
    - [`cancel`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/recoveryPlans.tsp#L747) — `POST` (action)
    - [`cancelOld`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/recoveryPlans.tsp#L663) — `POST` (action)
    - [`get`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/recoveryPlans.tsp#L649) — `GET` (read)
    - [`get`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/recoveryPlans.tsp#L739) — `GET` (read)
    - [`list`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/recoveryPlans.tsp#L656) — `GET` (list)
    - [`list`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/recoveryPlans.tsp#L743) — `GET` (list)
    - [`resume`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/recoveryPlans.tsp#L707) — `POST` (action)
    - [`resume`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/recoveryPlans.tsp#L758) — `POST` (action)
    - [`resumeOld`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/recoveryPlans.tsp#L692) — `POST` (action)
    - [`retry`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/recoveryPlans.tsp#L721) — `POST` (action)
    - [`retry`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/azureresiliencemanagement/resource-manager/Microsoft.AzureResilienceManagement/AzureResilienceManagement/recoveryPlans.tsp#L769) — `POST` (action)
