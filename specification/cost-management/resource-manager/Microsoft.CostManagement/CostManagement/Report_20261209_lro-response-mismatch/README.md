# lro-response-mismatch details

- Spec: `specification/cost-management/resource-manager/Microsoft.CostManagement/CostManagement`
- Source commit: `cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5`
- Status: `succeeded-findings`
- Rule: `@azure-tools/typespec-azure-resource-manager/lro-response-mismatch`
- Operation correlation: `semantic-operation-identity`
- [Aggregate report](../../../../../../documentation/typespec-arm-resource-data/Report_20261209_lro-response-mismatch/README.md)
- [Machine-readable diagnostics](diagnostics.json)

## Findings

### LRO-FBB9B6479C065A2F

**Operation:** [`Microsoft.CostManagement.GenerateCostDetailsReportOperationGroup.createOperation`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/cost-management/resource-manager/Microsoft.CostManagement/CostManagement/routes.tsp#L554)<br>
**Location:** [`specification/cost-management/resource-manager/Microsoft.CostManagement/CostManagement/routes.tsp:554:3`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/cost-management/resource-manager/Microsoft.CostManagement/CostManagement/routes.tsp#L554)<br>
**HTTP:** `POST /{scope}/providers/Microsoft.CostManagement/generateCostDetailsReport`<br>
**Diagnostic (warning, conflictingResponses):** A POST operation should not contain both a 204 (NoContent) response and a 200 (OK) response with a non-empty body.<br>
**Correlation:** `unmatched` - No resolved resource operation has the same semantic Operation target; route or name similarity was not used.<br>
**Recommendation (review-conflicting-responses):** Confirm the service's shipped POST response contract. Keep either the body-bearing 200 response or the 204 response only if that matches runtime behavior; then align the LRO final result with that response. Do not remove a shipped response solely to silence the rule. If both responses are intentional, treat this as a policy/rule review blocker before changing the contract. Suggested fix requires service-owner confirmation and has not been applied.

**Evidence:**

- Resolved LRO final result: `Microsoft.CostManagement.CostDetailsOperationResults`.
- HTTP responses: `200: Microsoft.CostManagement.CostDetailsOperationResults`, `202: void`, `204: void`, `*: Microsoft.CostManagement.GenerateCostDetailsReportErrorResponse`.

**Authored declaration:**

```tsp
/**
   * This API is the replacement for all previously release Usage Details APIs. Request to generate a cost details report for the provided date range, billing period (Only enterprise customers) or Invoice Id asynchronously at a certain scope. The initial call to request a report will return a 202 with a 'Location' and 'Retry-After' header. The 'Location' header will provide the endpoint to poll to get the result of the report generation. The 'Retry-After' provides the duration to wait before polling for the generated report. A call to poll the report operation will provide a 202 response with a 'Location' header if the operation is still in progress. Once the report generation operation completes, the polling endpoint will provide a 200 response along with details on the report blob(s) that are available for download. The details on the file(s) available for download will be available in the polling response body. To Understand cost details (formerly known as usage details) fields found in files ,see https://learn.microsoft.com/en-us/azure/cost-management-billing/automate/understand-usage-details-fields
   */
  #suppress "@azure-tools/typespec-azure-core/no-openapi" "FIXME: Update justification, follow aka.ms/tsp/conversion-fix for details"
  @operationId("GenerateCostDetailsReport_CreateOperation")
  @post
  @autoRoute
  @action("generateCostDetailsReport")
  @externalDocs("https://docs.microsoft.com/en-us/rest/api/costmanagement/")
  createOperation(
    ...ApiVersionParameter,

    /**
     * The ARM Resource ID for subscription, billing account, or other billing scopes.Currently Resource Group and Management Group are not supported. For details, see https://aka.ms/costmgmt/scopes.
     */
    @path(#{ allowReserved: true })
    scope: string,

    ...Azure.ResourceManager.Legacy.Provider,

    /**
     * Parameters supplied to the Create cost details operation.
     */
    @bodyRoot
    parameters: GenerateCostDetailsReportRequestDefinition,
  ):
    | ArmResponse<CostDetailsOperationResults>
    | ArmAcceptedLroResponse<LroHeaders = ArmLroLocationHeader<FinalResult = CostDetailsOperationResults>>
    | NoContentResponse
    | GenerateCostDetailsReportErrorResponse
```

**Correlated resource records and operations:**

- No resolved resource records matched.
