# lro-response-mismatch details

- Spec: `specification/compute/resource-manager/Microsoft.Compute/Bulkactions`
- Source commit: `cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5`
- Status: `succeeded-findings`
- Rule: `@azure-tools/typespec-azure-resource-manager/lro-response-mismatch`
- Operation correlation: `semantic-operation-identity`
- [Aggregate report](../../../../../../documentation/typespec-arm-resource-data/Report_20261209_lro-response-mismatch/README.md)
- [Machine-readable diagnostics](diagnostics.json)

## Findings

### LRO-50BD5F6F8E11B499

**Operation:** [`Microsoft.Compute.ScheduledActions.update`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/compute/resource-manager/Microsoft.Compute/Bulkactions/recurringBulkActions.tsp#L806)<br>
**Location:** [`specification/compute/resource-manager/Microsoft.Compute/Bulkactions/recurringBulkActions.tsp:806:3`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/compute/resource-manager/Microsoft.Compute/Bulkactions/recurringBulkActions.tsp#L806)<br>
**HTTP:** `PATCH /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Compute/scheduledActions/{scheduledActionName}`<br>
**Diagnostic (warning, mismatchedPatchOperation):** The final result type of operation update does not match the resource type. Please use standard Async templates or set the FinalResult type in the 202 response.<br>
**Correlation:** `matched`<br>
**Recommendation (align-lro-final-result):** Preserve the HTTP response contract and existing polling headers. Set the final result to `Microsoft.Compute.ScheduledAction` in the 202 LRO response metadata, preferably through the standard async template. For an existing location-header override, use `ArmLroLocationHeader<FinalResult = Microsoft.Compute.ScheduledAction>` within the existing `LroHeaders` expression; retain other header intersections. For a low-level response, configure the corresponding accepted/created response header metadata instead of adding an unsupported template argument. Confirm this matches the service's final polling payload, compare emitted OpenAPI and generated SDK poller results, and recompile. This is a suggested, not applied or service-validated, fix.

**Evidence:**

- Resolved LRO final result: `void`.
- HTTP responses: `200: Microsoft.Compute.ScheduledAction`, `202: void`, `*: Azure.ResourceManager.CommonTypes.ErrorResponse`.
- Rule-expected result: `Microsoft.Compute.ScheduledAction`.

**Authored declaration:**

```tsp
@doc("Updates the specified recurring bulk action.")
  @errorsDoc("The request failed. The response contains error details.")
  update is ArmCustomPatchAsync<
    ScheduledAction,
    Azure.ResourceManager.Foundations.ResourceUpdateModel<
      ScheduledAction,
      ScheduledActionPropertiesUpdate
    >,
    LroHeaders = ArmCombinedLroHeaders & Azure.Core.Foundations.RetryAfterHeader
  >
```

**Correlated resource records and operations:**

- [`Microsoft.Compute/scheduledActions`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/compute/resource-manager/Microsoft.Compute/Bulkactions/recurringBulkActions.tsp#L627)
  - Scope: resource group scope
  - Resource instance path: `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Compute/scheduledActions/{scheduledActionName}`
  - Operations:
    - [`attachResources`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/compute/resource-manager/Microsoft.Compute/Bulkactions/recurringBulkActions.tsp#L841) — `POST` (action)
    - [`cancelNextOccurrence`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/compute/resource-manager/Microsoft.Compute/Bulkactions/recurringBulkActions.tsp#L892) — `POST` (action)
    - [`createOrUpdate`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/compute/resource-manager/Microsoft.Compute/Bulkactions/recurringBulkActions.tsp#L800) — `PUT` (createOrUpdate)
    - [`delete`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/compute/resource-manager/Microsoft.Compute/Bulkactions/recurringBulkActions.tsp#L815) — `DELETE` (delete)
    - [`detachResources`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/compute/resource-manager/Microsoft.Compute/Bulkactions/recurringBulkActions.tsp#L853) — `POST` (action)
    - [`disable`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/compute/resource-manager/Microsoft.Compute/Bulkactions/recurringBulkActions.tsp#L874) — `POST` (action)
    - [`enable`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/compute/resource-manager/Microsoft.Compute/Bulkactions/recurringBulkActions.tsp#L883) — `POST` (action)
    - [`get`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/compute/resource-manager/Microsoft.Compute/Bulkactions/recurringBulkActions.tsp#L796) — `GET` (read)
    - [`listByResourceGroup`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/compute/resource-manager/Microsoft.Compute/Bulkactions/recurringBulkActions.tsp#L822) — `GET` (list)
    - [`listBySubscription`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/compute/resource-manager/Microsoft.Compute/Bulkactions/recurringBulkActions.tsp#L826) — `GET` (list)
    - [`patchResources`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/compute/resource-manager/Microsoft.Compute/Bulkactions/recurringBulkActions.tsp#L865) — `POST` (action)
    - [`triggerManualOccurrence`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/compute/resource-manager/Microsoft.Compute/Bulkactions/recurringBulkActions.tsp#L904) — `POST` (action)
    - [`update`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/compute/resource-manager/Microsoft.Compute/Bulkactions/recurringBulkActions.tsp#L804) — `PATCH` (update)
