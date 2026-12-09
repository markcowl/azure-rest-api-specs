# lro-response-mismatch details

- Spec: `specification/sql/resource-manager/Microsoft.Sql/SQL`
- Source commit: `cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5`
- Status: `succeeded-findings`
- Rule: `@azure-tools/typespec-azure-resource-manager/lro-response-mismatch`
- Operation correlation: `semantic-operation-identity`
- [Aggregate report](../../../../../../documentation/typespec-arm-resource-data/Report_20261209_lro-response-mismatch/README.md)
- [Machine-readable diagnostics](diagnostics.json)

## Findings

### LRO-7CE628C63FB0D7C9

**Operation:** [`Microsoft.Sql.ManagedInstanceLongTermRetentionPolicies.delete`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/sql/resource-manager/Microsoft.Sql/SQL/ManagedInstanceLongTermRetentionPolicy.tsp#L61)<br>
**Location:** [`specification/sql/resource-manager/Microsoft.Sql/SQL/ManagedInstanceLongTermRetentionPolicy.tsp:61:3`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/sql/resource-manager/Microsoft.Sql/SQL/ManagedInstanceLongTermRetentionPolicy.tsp#L61)<br>
**HTTP:** `DELETE /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Sql/managedInstances/{managedInstanceName}/databases/{databaseName}/backupLongTermRetentionPolicies/{policyName}`<br>
**Diagnostic (warning, mismatchedDeleteOperation):** The final result type of operation delete does not match the resource type. Please use standard Async templates or set the FinalResult type in the 202 response to void.<br>
**Correlation:** `matched`<br>
**Recommendation (align-lro-final-result):** Preserve the HTTP response contract and existing polling headers. Set the final result to `void` in the 202 LRO response metadata, preferably through the standard async template. For an existing location-header override, use `ArmLroLocationHeader<FinalResult = void>` within the existing `LroHeaders` expression; retain other header intersections. For a low-level response, configure the corresponding accepted/created response header metadata instead of adding an unsupported template argument. Confirm this matches the service's final polling payload, compare emitted OpenAPI and generated SDK poller results, and recompile. This is a suggested, not applied or service-validated, fix.

**Evidence:**

- Resolved LRO final result: `Microsoft.Sql.ManagedInstanceLongTermRetentionPolicy`.
- HTTP responses: `200: Microsoft.Sql.ManagedInstanceLongTermRetentionPolicy`, `202: void`, `*: Azure.ResourceManager.CommonTypes.ErrorResponse`.
- Rule-expected result: `void`.

**Authored declaration:**

```tsp
/**
   * Deletes a managed database's long term retention policy.
   */
  #suppress "@azure-tools/typespec-azure-resource-manager/arm-delete-operation-response-codes" "FIXME: Update justification, follow aka.ms/tsp/conversion-fix for details"
  #suppress "@azure-tools/typespec-azure-resource-manager/no-response-body" "Existing DELETE 200 response body is retained for backward compatibility."
  delete is ArmResourceDeleteWithoutOkAsync<
    ManagedInstanceLongTermRetentionPolicy,
    Response =
      | ArmResponse<ManagedInstanceLongTermRetentionPolicy>
      | ArmDeleteAcceptedLroResponse<LroHeaders = ArmLroLocationHeader<FinalResult = ManagedInstanceLongTermRetentionPolicy>>
  >
```

**Correlated resource records and operations:**

- [`Microsoft.Sql/managedInstances/databases/backupLongTermRetentionPolicies`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/sql/resource-manager/Microsoft.Sql/SQL/ManagedInstanceLongTermRetentionPolicy.tsp#L14)
  - Scope: resource group scope
  - Resource instance path: `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Sql/managedInstances/{managedInstanceName}/databases/{databaseName}/backupLongTermRetentionPolicies/{policyName}`
  - Operations:
    - [`createOrUpdate`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/sql/resource-manager/Microsoft.Sql/SQL/ManagedInstanceLongTermRetentionPolicy.tsp#L44) — `PUT` (createOrUpdate)
    - [`delete`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/sql/resource-manager/Microsoft.Sql/SQL/ManagedInstanceLongTermRetentionPolicy.tsp#L56) — `DELETE` (delete)
    - [`get`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/sql/resource-manager/Microsoft.Sql/SQL/ManagedInstanceLongTermRetentionPolicy.tsp#L39) — `GET` (read)
    - [`listByDatabase`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/sql/resource-manager/Microsoft.Sql/SQL/ManagedInstanceLongTermRetentionPolicy.tsp#L68) — `GET` (list)
