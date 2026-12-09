# lro-response-mismatch details

- Spec: `specification/deviceregistry/resource-manager/Microsoft.DeviceRegistry/DeviceRegistry`
- Source commit: `cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5`
- Status: `succeeded-findings`
- Rule: `@azure-tools/typespec-azure-resource-manager/lro-response-mismatch`
- Operation correlation: `semantic-operation-identity`
- [Aggregate report](../../../../../../documentation/typespec-arm-resource-data/Report_20261209_lro-response-mismatch/README.md)
- [Machine-readable diagnostics](diagnostics.json)

## Findings

### LRO-016B82ECAE564038

**Operation:** [`Microsoft.DeviceRegistry.Groups.refreshMembers`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/deviceregistry/resource-manager/Microsoft.DeviceRegistry/DeviceRegistry/groups.tsp#L136)<br>
**Location:** [`specification/deviceregistry/resource-manager/Microsoft.DeviceRegistry/DeviceRegistry/groups.tsp:136:3`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/deviceregistry/resource-manager/Microsoft.DeviceRegistry/DeviceRegistry/groups.tsp#L136)<br>
**HTTP:** `POST /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DeviceRegistry/namespaces/{namespaceName}/groups/{groupName}/refreshMembers`<br>
**Diagnostic (warning, default):** The final result type of a long-running POST operation does not match the response. Specify the FinalResult in the LroHeaders parameter to match the response type. For example: 'LroHeaders = ArmLroLocationHeader<FinalResult = ResponseType>'.<br>
**Correlation:** `matched`<br>
**Recommendation (align-lro-final-result):** Preserve the HTTP response contract and existing polling headers. Set the final result to `void` in the 202 LRO response metadata, preferably through the standard async template. For an existing location-header override, use `ArmLroLocationHeader<FinalResult = void>` within the existing `LroHeaders` expression; retain other header intersections. For a low-level response, configure the corresponding accepted/created response header metadata instead of adding an unsupported template argument. Confirm this matches the service's final polling payload, compare emitted OpenAPI and generated SDK poller results, and recompile. This is a suggested, not applied or service-validated, fix.

**Evidence:**

- Resolved LRO final result: `Microsoft.DeviceRegistry.RefreshGroupMembersResult`.
- HTTP responses: `202: void`, `204: void`, `*: Azure.ResourceManager.CommonTypes.ErrorResponse`.
- Rule-expected result: `void`.

**Authored declaration:**

```tsp
#suppress "@azure-tools/typespec-azure-resource-manager/arm-post-operation-response-codes" "The final response has no content, so 204 is returned."
  @doc("Refreshes the members of this group.")
  @useFinalStateVia("azure-async-operation")
  refreshMembers is ArmResourceActionNoContentAsync<
    Resource = Group,
    Request = void,
    LroHeaders = RefreshMembersLroHeaders
  >
```

**Correlated resource records and operations:**

- [`Microsoft.DeviceRegistry/namespaces/groups`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/deviceregistry/resource-manager/Microsoft.DeviceRegistry/DeviceRegistry/groups.tsp#L17)
  - Scope: resource group scope
  - Resource instance path: `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DeviceRegistry/namespaces/{namespaceName}/groups/{groupName}`
  - Operations:
    - [`countMembers`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/deviceregistry/resource-manager/Microsoft.DeviceRegistry/DeviceRegistry/groups.tsp#L142) — `POST` (action)
    - [`createOrReplace`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/deviceregistry/resource-manager/Microsoft.DeviceRegistry/DeviceRegistry/groups.tsp#L119) — `PUT` (createOrUpdate)
    - [`delete`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/deviceregistry/resource-manager/Microsoft.DeviceRegistry/DeviceRegistry/groups.tsp#L130) — `DELETE` (delete)
    - [`get`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/deviceregistry/resource-manager/Microsoft.DeviceRegistry/DeviceRegistry/groups.tsp#L118) — `GET` (read)
    - [`listByNamespace`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/deviceregistry/resource-manager/Microsoft.DeviceRegistry/DeviceRegistry/groups.tsp#L131) — `GET` (list)
    - [`listMembers`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/deviceregistry/resource-manager/Microsoft.DeviceRegistry/DeviceRegistry/groups.tsp#L145) — `POST` (action)
    - [`refreshMembers`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/deviceregistry/resource-manager/Microsoft.DeviceRegistry/DeviceRegistry/groups.tsp#L133) — `POST` (action)
    - [`update`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/deviceregistry/resource-manager/Microsoft.DeviceRegistry/DeviceRegistry/groups.tsp#L123) — `PATCH` (update)

### LRO-92995C2C85EEA031

**Operation:** [`Microsoft.DeviceRegistry.Namespaces.migrate`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/deviceregistry/resource-manager/Microsoft.DeviceRegistry/DeviceRegistry/namespaces.tsp#L679)<br>
**Location:** [`specification/deviceregistry/resource-manager/Microsoft.DeviceRegistry/DeviceRegistry/namespaces.tsp:679:3`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/deviceregistry/resource-manager/Microsoft.DeviceRegistry/DeviceRegistry/namespaces.tsp#L679)<br>
**HTTP:** `POST /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DeviceRegistry/namespaces/{namespaceName}/migrate`<br>
**Diagnostic (warning, default):** The final result type of a long-running POST operation does not match the response. Specify the FinalResult in the LroHeaders parameter to match the response type. For example: 'LroHeaders = ArmLroLocationHeader<FinalResult = ResponseType>'.<br>
**Correlation:** `matched`<br>
**Recommendation (align-lro-final-result):** Preserve the HTTP response contract and existing polling headers. Set the final result to `Microsoft.DeviceRegistry.NamespaceMigrateResponse` in the 202 LRO response metadata, preferably through the standard async template. For an existing location-header override, use `ArmLroLocationHeader<FinalResult = Microsoft.DeviceRegistry.NamespaceMigrateResponse>` within the existing `LroHeaders` expression; retain other header intersections. For a low-level response, configure the corresponding accepted/created response header metadata instead of adding an unsupported template argument. Confirm this matches the service's final polling payload, compare emitted OpenAPI and generated SDK poller results, and recompile. This is a suggested, not applied or service-validated, fix.

**Evidence:**

- Resolved LRO final result: `void`.
- HTTP responses: `200: Microsoft.DeviceRegistry.NamespaceMigrateResponse`, `202: void`, `*: Azure.ResourceManager.CommonTypes.ErrorResponse`.
- Rule-expected result: `Microsoft.DeviceRegistry.NamespaceMigrateResponse`.

**Authored declaration:**

```tsp
@doc("Migrate the resources into Namespace")
  @added(Versions.v2025_10_01)
  migrate is ArmResourceActionAsync<
    Namespace,
    NamespaceMigrateRequest,
    NamespaceMigrateResponse,
    LroHeaders = ArmAsyncOperationHeader &
      ArmLroLocationHeader &
      Azure.Core.Foundations.RetryAfterHeader
  >
```

**Correlated resource records and operations:**

- [`Microsoft.DeviceRegistry/namespaces`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/deviceregistry/resource-manager/Microsoft.DeviceRegistry/DeviceRegistry/namespaces.tsp#L16)
  - Scope: resource group scope
  - Resource instance path: `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DeviceRegistry/namespaces/{namespaceName}`
  - Operations:
    - [`createOrReplace`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/deviceregistry/resource-manager/Microsoft.DeviceRegistry/DeviceRegistry/namespaces.tsp#L662) — `PUT` (createOrUpdate)
    - [`delete`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/deviceregistry/resource-manager/Microsoft.DeviceRegistry/DeviceRegistry/namespaces.tsp#L673) — `DELETE` (delete)
    - [`generateReport`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/deviceregistry/resource-manager/Microsoft.DeviceRegistry/DeviceRegistry/namespaces.tsp#L688) — `POST` (action)
    - [`get`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/deviceregistry/resource-manager/Microsoft.DeviceRegistry/DeviceRegistry/namespaces.tsp#L661) — `GET` (read)
    - [`getLatestReport`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/deviceregistry/resource-manager/Microsoft.DeviceRegistry/DeviceRegistry/namespaces.tsp#L700) — `POST` (action)
    - [`listByResourceGroup`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/deviceregistry/resource-manager/Microsoft.DeviceRegistry/DeviceRegistry/namespaces.tsp#L674) — `GET` (list)
    - [`listBySubscription`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/deviceregistry/resource-manager/Microsoft.DeviceRegistry/DeviceRegistry/namespaces.tsp#L675) — `GET` (list)
    - [`migrate`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/deviceregistry/resource-manager/Microsoft.DeviceRegistry/DeviceRegistry/namespaces.tsp#L677) — `POST` (action)
    - [`update`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/deviceregistry/resource-manager/Microsoft.DeviceRegistry/DeviceRegistry/namespaces.tsp#L666) — `PATCH` (update)

### LRO-F72808F043A1B442

**Operation:** [`Microsoft.DeviceRegistry.NamespaceAssets.executeAction`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/deviceregistry/resource-manager/Microsoft.DeviceRegistry/DeviceRegistry/ns_assets.tsp#L115)<br>
**Location:** [`specification/deviceregistry/resource-manager/Microsoft.DeviceRegistry/DeviceRegistry/ns_assets.tsp:115:3`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/deviceregistry/resource-manager/Microsoft.DeviceRegistry/DeviceRegistry/ns_assets.tsp#L115)<br>
**HTTP:** `POST /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DeviceRegistry/namespaces/{namespaceName}/assets/{assetName}/executeAction`<br>
**Diagnostic (warning, default):** The final result type of a long-running POST operation does not match the response. Specify the FinalResult in the LroHeaders parameter to match the response type. For example: 'LroHeaders = ArmLroLocationHeader<FinalResult = ResponseType>'.<br>
**Correlation:** `matched`<br>
**Recommendation (align-lro-final-result):** Preserve the HTTP response contract and existing polling headers. Set the final result to `Microsoft.DeviceRegistry.NamespaceAssetExecuteActionResponse` in the 202 LRO response metadata, preferably through the standard async template. For an existing location-header override, use `ArmLroLocationHeader<FinalResult = Microsoft.DeviceRegistry.NamespaceAssetExecuteActionResponse>` within the existing `LroHeaders` expression; retain other header intersections. For a low-level response, configure the corresponding accepted/created response header metadata instead of adding an unsupported template argument. Confirm this matches the service's final polling payload, compare emitted OpenAPI and generated SDK poller results, and recompile. This is a suggested, not applied or service-validated, fix.

**Evidence:**

- Resolved LRO final result: `void`.
- HTTP responses: `200: Microsoft.DeviceRegistry.NamespaceAssetExecuteActionResponse`, `202: void`, `*: Azure.ResourceManager.CommonTypes.ErrorResponse`.
- Rule-expected result: `Microsoft.DeviceRegistry.NamespaceAssetExecuteActionResponse`.

**Authored declaration:**

```tsp
@doc("A long-running resource action.")
  @added(Versions.v2026_04_01)
  executeAction is ArmResourceActionAsync<
    NamespaceAsset,
    NamespaceAssetExecuteActionRequest,
    NamespaceAssetExecuteActionResponse,
    LroHeaders = ArmAsyncOperationHeader &
      ArmLroLocationHeader &
      Azure.Core.Foundations.RetryAfterHeader
  >
```

**Correlated resource records and operations:**

- [`Microsoft.DeviceRegistry/namespaces/assets`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/deviceregistry/resource-manager/Microsoft.DeviceRegistry/DeviceRegistry/ns_assets.tsp#L18)
  - Scope: resource group scope
  - Resource instance path: `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DeviceRegistry/namespaces/{namespaceName}/assets/{assetName}`
  - Operations:
    - [`createOrReplace`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/deviceregistry/resource-manager/Microsoft.DeviceRegistry/DeviceRegistry/ns_assets.tsp#L99) — `PUT` (createOrUpdate)
    - [`delete`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/deviceregistry/resource-manager/Microsoft.DeviceRegistry/DeviceRegistry/ns_assets.tsp#L110) — `DELETE` (delete)
    - [`executeAction`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/deviceregistry/resource-manager/Microsoft.DeviceRegistry/DeviceRegistry/ns_assets.tsp#L113) — `POST` (action)
    - [`get`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/deviceregistry/resource-manager/Microsoft.DeviceRegistry/DeviceRegistry/ns_assets.tsp#L98) — `GET` (read)
    - [`listByNamespace`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/deviceregistry/resource-manager/Microsoft.DeviceRegistry/DeviceRegistry/ns_assets.tsp#L111) — `GET` (list)
    - [`update`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/deviceregistry/resource-manager/Microsoft.DeviceRegistry/DeviceRegistry/ns_assets.tsp#L103) — `PATCH` (update)

### LRO-5FD4614A721B89C8

**Operation:** [`Microsoft.DeviceRegistry.NamespaceDevices.revoke`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/deviceregistry/resource-manager/Microsoft.DeviceRegistry/DeviceRegistry/ns_devices.tsp#L99)<br>
**Location:** [`specification/deviceregistry/resource-manager/Microsoft.DeviceRegistry/DeviceRegistry/ns_devices.tsp:99:3`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/deviceregistry/resource-manager/Microsoft.DeviceRegistry/DeviceRegistry/ns_devices.tsp#L99)<br>
**HTTP:** `POST /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DeviceRegistry/namespaces/{namespaceName}/devices/{deviceName}/revoke`<br>
**Diagnostic (warning, default):** The final result type of a long-running POST operation does not match the response. Specify the FinalResult in the LroHeaders parameter to match the response type. For example: 'LroHeaders = ArmLroLocationHeader<FinalResult = ResponseType>'.<br>
**Correlation:** `matched`<br>
**Recommendation (align-lro-final-result):** Preserve the HTTP response contract and existing polling headers. Set the final result to `Microsoft.DeviceRegistry.DeviceCredentialsRevokeResponse` in the 202 LRO response metadata, preferably through the standard async template. For an existing location-header override, use `ArmLroLocationHeader<FinalResult = Microsoft.DeviceRegistry.DeviceCredentialsRevokeResponse>` within the existing `LroHeaders` expression; retain other header intersections. For a low-level response, configure the corresponding accepted/created response header metadata instead of adding an unsupported template argument. Confirm this matches the service's final polling payload, compare emitted OpenAPI and generated SDK poller results, and recompile. This is a suggested, not applied or service-validated, fix.

**Evidence:**

- Resolved LRO final result: `void`.
- HTTP responses: `200: Microsoft.DeviceRegistry.DeviceCredentialsRevokeResponse`, `202: void`, `*: Azure.ResourceManager.CommonTypes.ErrorResponse`.
- Rule-expected result: `Microsoft.DeviceRegistry.DeviceCredentialsRevokeResponse`.

**Authored declaration:**

```tsp
@doc("A long-running resource action.")
  @added(Versions.v2026_03_01_preview)
  @removed(Versions.v2026_04_01)
  revoke is ArmResourceActionAsync<
    NamespaceDevice,
    DeviceCredentialsRevokeRequest,
    DeviceCredentialsRevokeResponse,
    LroHeaders = ArmAsyncOperationHeader &
      ArmLroLocationHeader &
      Azure.Core.Foundations.RetryAfterHeader
  >
```

**Correlated resource records and operations:**

- [`Microsoft.DeviceRegistry/namespaces/devices`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/deviceregistry/resource-manager/Microsoft.DeviceRegistry/DeviceRegistry/ns_devices.tsp#L16)
  - Scope: resource group scope
  - Resource instance path: `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DeviceRegistry/namespaces/{namespaceName}/devices/{deviceName}`
  - Operations:
    - [`createOrReplace`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/deviceregistry/resource-manager/Microsoft.DeviceRegistry/DeviceRegistry/ns_devices.tsp#L79) — `PUT` (createOrUpdate)
    - [`delete`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/deviceregistry/resource-manager/Microsoft.DeviceRegistry/DeviceRegistry/ns_devices.tsp#L92) — `DELETE` (delete)
    - [`get`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/deviceregistry/resource-manager/Microsoft.DeviceRegistry/DeviceRegistry/ns_devices.tsp#L78) — `GET` (read)
    - [`listByNamespace`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/deviceregistry/resource-manager/Microsoft.DeviceRegistry/DeviceRegistry/ns_devices.tsp#L93) — `GET` (list)
    - [`revoke`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/deviceregistry/resource-manager/Microsoft.DeviceRegistry/DeviceRegistry/ns_devices.tsp#L96) — `POST` (action)
    - [`update`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/deviceregistry/resource-manager/Microsoft.DeviceRegistry/DeviceRegistry/ns_devices.tsp#L83) — `PATCH` (update)
