# lro-response-mismatch details

- Spec: `specification/networkcloud/resource-manager/Microsoft.NetworkCloud/NetworkCloud`
- Source commit: `cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5`
- Status: `succeeded-findings`
- Rule: `@azure-tools/typespec-azure-resource-manager/lro-response-mismatch`
- Operation correlation: `semantic-operation-identity`
- [Aggregate report](../../../../../../documentation/typespec-arm-resource-data/Report_20261209_lro-response-mismatch/README.md)
- [Machine-readable diagnostics](diagnostics.json)

## Findings

### LRO-0495502B60238B80

**Operation:** [`Microsoft.NetworkCloud.AccessBridges.delete`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/networkcloud/resource-manager/Microsoft.NetworkCloud/NetworkCloud/accessbridges/AccessBridge.tsp#L73)<br>
**Location:** [`specification/networkcloud/resource-manager/Microsoft.NetworkCloud/NetworkCloud/accessbridges/AccessBridge.tsp:73:3`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/networkcloud/resource-manager/Microsoft.NetworkCloud/NetworkCloud/accessbridges/AccessBridge.tsp#L73)<br>
**HTTP:** `DELETE /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.NetworkCloud/accessBridges/{accessBridgeName}`<br>
**Diagnostic (warning, mismatchedDeleteOperation):** The final result type of operation delete does not match the resource type. Please use standard Async templates or set the FinalResult type in the 202 response to void.<br>
**Correlation:** `matched`<br>
**Recommendation (align-lro-final-result):** Preserve the HTTP response contract and existing polling headers. Set the final result to `void` in the 202 LRO response metadata, preferably through the standard async template. For an existing location-header override, use `ArmLroLocationHeader<FinalResult = void>` within the existing `LroHeaders` expression; retain other header intersections. For a low-level response, configure the corresponding accepted/created response header metadata instead of adding an unsupported template argument. Confirm this matches the service's final polling payload, compare emitted OpenAPI and generated SDK poller results, and recompile. This is a suggested, not applied or service-validated, fix.

**Evidence:**

- Resolved LRO final result: `Microsoft.NetworkCloud.OperationStatusResult`.
- HTTP responses: `202: void`, `204: void`, `*: Azure.ResourceManager.CommonTypes.ErrorResponse`.
- Rule-expected result: `void`.

**Authored declaration:**

```tsp
/**
   * Delete the specified access bridge.
   */
  delete is ArmResourceDeleteWithoutOkAsync<
    AccessBridge,
    Parameters = {
      ...IfMatchParameter;
      ...IfNoneMatchParameter;
    },
    Response =
      | ArmDeleteAcceptedLroResponse<LroHeaders = ArmLroLocationHeader<FinalResult = OperationStatusResult>>
      | ArmDeletedNoContentResponse
  >
```

**Correlated resource records and operations:**

- [`Microsoft.NetworkCloud/accessBridges`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/networkcloud/resource-manager/Microsoft.NetworkCloud/NetworkCloud/accessbridges/AccessBridge.tsp#L24)
  - Scope: resource group scope
  - Resource instance path: `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.NetworkCloud/accessBridges/{accessBridgeName}`
  - Operations:
    - [`createOrUpdate`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/networkcloud/resource-manager/Microsoft.NetworkCloud/NetworkCloud/accessbridges/AccessBridge.tsp#L46) — `PUT` (createOrUpdate)
    - [`delete`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/networkcloud/resource-manager/Microsoft.NetworkCloud/NetworkCloud/accessbridges/AccessBridge.tsp#L70) — `DELETE` (delete)
    - [`get`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/networkcloud/resource-manager/Microsoft.NetworkCloud/NetworkCloud/accessbridges/AccessBridge.tsp#L41) — `GET` (read)
    - [`listByResourceGroup`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/networkcloud/resource-manager/Microsoft.NetworkCloud/NetworkCloud/accessbridges/AccessBridge.tsp#L84) — `GET` (list)
    - [`listBySubscription`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/networkcloud/resource-manager/Microsoft.NetworkCloud/NetworkCloud/accessbridges/AccessBridge.tsp#L96) — `GET` (list)
    - [`update`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/networkcloud/resource-manager/Microsoft.NetworkCloud/NetworkCloud/accessbridges/AccessBridge.tsp#L54) — `PATCH` (update)

### LRO-1CCD5BA60AF68244

**Operation:** [`Microsoft.NetworkCloud.BareMetalMachines.delete`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/networkcloud/resource-manager/Microsoft.NetworkCloud/NetworkCloud/baremetalmachines/BareMetalMachine.tsp#L75)<br>
**Location:** [`specification/networkcloud/resource-manager/Microsoft.NetworkCloud/NetworkCloud/baremetalmachines/BareMetalMachine.tsp:75:3`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/networkcloud/resource-manager/Microsoft.NetworkCloud/NetworkCloud/baremetalmachines/BareMetalMachine.tsp#L75)<br>
**HTTP:** `DELETE /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.NetworkCloud/bareMetalMachines/{bareMetalMachineName}`<br>
**Diagnostic (warning, mismatchedDeleteOperation):** The final result type of operation delete does not match the resource type. Please use standard Async templates or set the FinalResult type in the 202 response to void.<br>
**Correlation:** `matched`<br>
**Recommendation (align-lro-final-result):** Preserve the HTTP response contract and existing polling headers. Set the final result to `void` in the 202 LRO response metadata, preferably through the standard async template. For an existing location-header override, use `ArmLroLocationHeader<FinalResult = void>` within the existing `LroHeaders` expression; retain other header intersections. For a low-level response, configure the corresponding accepted/created response header metadata instead of adding an unsupported template argument. Confirm this matches the service's final polling payload, compare emitted OpenAPI and generated SDK poller results, and recompile. This is a suggested, not applied or service-validated, fix.

**Evidence:**

- Resolved LRO final result: `Microsoft.NetworkCloud.OperationStatusResult`.
- HTTP responses: `202: void`, `204: void`, `*: Azure.ResourceManager.CommonTypes.ErrorResponse`.
- Rule-expected result: `void`.

**Authored declaration:**

```tsp
/**
   * Delete the provided bare metal machine. All customer initiated requests will be rejected as the life cycle of this resource is managed by the system.
   */
  delete is ArmResourceDeleteWithoutOkAsync<
    BareMetalMachine,
    Parameters = {
      ...IfMatchParameter;
      ...IfNoneMatchParameter;
    },
    Response =
      | ArmDeleteAcceptedLroResponse<LroHeaders = ArmLroLocationHeader<FinalResult = OperationStatusResult>>
      | ArmDeletedNoContentResponse
  >
```

**Correlated resource records and operations:**

- [`Microsoft.NetworkCloud/bareMetalMachines`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/networkcloud/resource-manager/Microsoft.NetworkCloud/NetworkCloud/baremetalmachines/BareMetalMachine.tsp#L23)
  - Scope: resource group scope
  - Resource instance path: `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.NetworkCloud/bareMetalMachines/{bareMetalMachineName}`
  - Operations:
    - [`cordon`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/networkcloud/resource-manager/Microsoft.NetworkCloud/NetworkCloud/baremetalmachines/BareMetalMachine.tsp#L110) — `POST` (action)
    - [`createOrUpdate`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/networkcloud/resource-manager/Microsoft.NetworkCloud/NetworkCloud/baremetalmachines/BareMetalMachine.tsp#L43) — `PUT` (createOrUpdate)
    - [`delete`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/networkcloud/resource-manager/Microsoft.NetworkCloud/NetworkCloud/baremetalmachines/BareMetalMachine.tsp#L72) — `DELETE` (delete)
    - [`get`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/networkcloud/resource-manager/Microsoft.NetworkCloud/NetworkCloud/baremetalmachines/BareMetalMachine.tsp#L38) — `GET` (read)
    - [`listByResourceGroup`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/networkcloud/resource-manager/Microsoft.NetworkCloud/NetworkCloud/baremetalmachines/BareMetalMachine.tsp#L86) — `GET` (list)
    - [`listBySubscription`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/networkcloud/resource-manager/Microsoft.NetworkCloud/NetworkCloud/baremetalmachines/BareMetalMachine.tsp#L98) — `GET` (list)
    - [`powerOff`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/networkcloud/resource-manager/Microsoft.NetworkCloud/NetworkCloud/baremetalmachines/BareMetalMachine.tsp#L120) — `POST` (action)
    - [`reimage`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/networkcloud/resource-manager/Microsoft.NetworkCloud/NetworkCloud/baremetalmachines/BareMetalMachine.tsp#L139) — `POST` (action)
    - [`reimageOld`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/networkcloud/resource-manager/Microsoft.NetworkCloud/NetworkCloud/baremetalmachines/BareMetalMachine.tsp#L131) — `POST` (action)
    - [`replace`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/networkcloud/resource-manager/Microsoft.NetworkCloud/NetworkCloud/baremetalmachines/BareMetalMachine.tsp#L151) — `POST` (action)
    - [`restart`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/networkcloud/resource-manager/Microsoft.NetworkCloud/NetworkCloud/baremetalmachines/BareMetalMachine.tsp#L161) — `POST` (action)
    - [`runCommand`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/networkcloud/resource-manager/Microsoft.NetworkCloud/NetworkCloud/baremetalmachines/BareMetalMachine.tsp#L166) — `POST` (action)
    - [`runDataExtracts`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/networkcloud/resource-manager/Microsoft.NetworkCloud/NetworkCloud/baremetalmachines/BareMetalMachine.tsp#L175) — `POST` (action)
    - [`runDataExtractsRestricted`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/networkcloud/resource-manager/Microsoft.NetworkCloud/NetworkCloud/baremetalmachines/BareMetalMachine.tsp#L184) — `POST` (action)
    - [`runReadCommands`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/networkcloud/resource-manager/Microsoft.NetworkCloud/NetworkCloud/baremetalmachines/BareMetalMachine.tsp#L193) — `POST` (action)
    - [`start`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/networkcloud/resource-manager/Microsoft.NetworkCloud/NetworkCloud/baremetalmachines/BareMetalMachine.tsp#L202) — `POST` (action)
    - [`uncordon`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/networkcloud/resource-manager/Microsoft.NetworkCloud/NetworkCloud/baremetalmachines/BareMetalMachine.tsp#L207) — `POST` (action)
    - [`update`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/networkcloud/resource-manager/Microsoft.NetworkCloud/NetworkCloud/baremetalmachines/BareMetalMachine.tsp#L55) — `PATCH` (update)

### LRO-C26F92B3742F50A5

**Operation:** [`Microsoft.NetworkCloud.CloudServicesNetworks.delete`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/networkcloud/resource-manager/Microsoft.NetworkCloud/NetworkCloud/cloudservicesnetworks/CloudServicesNetwork.tsp#L71)<br>
**Location:** [`specification/networkcloud/resource-manager/Microsoft.NetworkCloud/NetworkCloud/cloudservicesnetworks/CloudServicesNetwork.tsp:71:3`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/networkcloud/resource-manager/Microsoft.NetworkCloud/NetworkCloud/cloudservicesnetworks/CloudServicesNetwork.tsp#L71)<br>
**HTTP:** `DELETE /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.NetworkCloud/cloudServicesNetworks/{cloudServicesNetworkName}`<br>
**Diagnostic (warning, mismatchedDeleteOperation):** The final result type of operation delete does not match the resource type. Please use standard Async templates or set the FinalResult type in the 202 response to void.<br>
**Correlation:** `matched`<br>
**Recommendation (align-lro-final-result):** Preserve the HTTP response contract and existing polling headers. Set the final result to `void` in the 202 LRO response metadata, preferably through the standard async template. For an existing location-header override, use `ArmLroLocationHeader<FinalResult = void>` within the existing `LroHeaders` expression; retain other header intersections. For a low-level response, configure the corresponding accepted/created response header metadata instead of adding an unsupported template argument. Confirm this matches the service's final polling payload, compare emitted OpenAPI and generated SDK poller results, and recompile. This is a suggested, not applied or service-validated, fix.

**Evidence:**

- Resolved LRO final result: `Microsoft.NetworkCloud.OperationStatusResult`.
- HTTP responses: `202: void`, `204: void`, `*: Azure.ResourceManager.CommonTypes.ErrorResponse`.
- Rule-expected result: `void`.

**Authored declaration:**

```tsp
/**
   * Delete the provided cloud services network.
   */
  delete is ArmResourceDeleteWithoutOkAsync<
    CloudServicesNetwork,
    Parameters = {
      ...IfMatchParameter;
      ...IfNoneMatchParameter;
    },
    Response =
      | ArmDeleteAcceptedLroResponse<LroHeaders = ArmLroLocationHeader<FinalResult = OperationStatusResult>>
      | ArmDeletedNoContentResponse
  >
```

**Correlated resource records and operations:**

- [`Microsoft.NetworkCloud/cloudServicesNetworks`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/networkcloud/resource-manager/Microsoft.NetworkCloud/NetworkCloud/cloudservicesnetworks/CloudServicesNetwork.tsp#L21)
  - Scope: resource group scope
  - Resource instance path: `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.NetworkCloud/cloudServicesNetworks/{cloudServicesNetworkName}`
  - Operations:
    - [`createOrUpdate`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/networkcloud/resource-manager/Microsoft.NetworkCloud/NetworkCloud/cloudservicesnetworks/CloudServicesNetwork.tsp#L39) — `PUT` (createOrUpdate)
    - [`delete`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/networkcloud/resource-manager/Microsoft.NetworkCloud/NetworkCloud/cloudservicesnetworks/CloudServicesNetwork.tsp#L68) — `DELETE` (delete)
    - [`get`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/networkcloud/resource-manager/Microsoft.NetworkCloud/NetworkCloud/cloudservicesnetworks/CloudServicesNetwork.tsp#L34) — `GET` (read)
    - [`listByResourceGroup`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/networkcloud/resource-manager/Microsoft.NetworkCloud/NetworkCloud/cloudservicesnetworks/CloudServicesNetwork.tsp#L82) — `GET` (list)
    - [`listBySubscription`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/networkcloud/resource-manager/Microsoft.NetworkCloud/NetworkCloud/cloudservicesnetworks/CloudServicesNetwork.tsp#L94) — `GET` (list)
    - [`update`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/networkcloud/resource-manager/Microsoft.NetworkCloud/NetworkCloud/cloudservicesnetworks/CloudServicesNetwork.tsp#L51) — `PATCH` (update)

### LRO-B1C3521E0CF99874

**Operation:** [`Microsoft.NetworkCloud.ClusterManagers.delete`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/networkcloud/resource-manager/Microsoft.NetworkCloud/NetworkCloud/clustermanagers/ClusterManager.tsp#L77)<br>
**Location:** [`specification/networkcloud/resource-manager/Microsoft.NetworkCloud/NetworkCloud/clustermanagers/ClusterManager.tsp:77:3`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/networkcloud/resource-manager/Microsoft.NetworkCloud/NetworkCloud/clustermanagers/ClusterManager.tsp#L77)<br>
**HTTP:** `DELETE /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.NetworkCloud/clusterManagers/{clusterManagerName}`<br>
**Diagnostic (warning, mismatchedDeleteOperation):** The final result type of operation delete does not match the resource type. Please use standard Async templates or set the FinalResult type in the 202 response to void.<br>
**Correlation:** `matched`<br>
**Recommendation (align-lro-final-result):** Preserve the HTTP response contract and existing polling headers. Set the final result to `void` in the 202 LRO response metadata, preferably through the standard async template. For an existing location-header override, use `ArmLroLocationHeader<FinalResult = void>` within the existing `LroHeaders` expression; retain other header intersections. For a low-level response, configure the corresponding accepted/created response header metadata instead of adding an unsupported template argument. Confirm this matches the service's final polling payload, compare emitted OpenAPI and generated SDK poller results, and recompile. This is a suggested, not applied or service-validated, fix.

**Evidence:**

- Resolved LRO final result: `Microsoft.NetworkCloud.OperationStatusResult`.
- HTTP responses: `202: void`, `204: void`, `*: Azure.ResourceManager.CommonTypes.ErrorResponse`.
- Rule-expected result: `void`.

**Authored declaration:**

```tsp
/**
   * Delete the provided cluster manager.
   */
  delete is ArmResourceDeleteWithoutOkAsync<
    ClusterManager,
    Parameters = {
      ...IfMatchParameter;
      ...IfNoneMatchParameter;
    },
    Response =
      | ArmDeleteAcceptedLroResponse<LroHeaders = ArmLroLocationHeader<FinalResult = OperationStatusResult>>
      | ArmDeletedNoContentResponse
  >
```

**Correlated resource records and operations:**

- [`Microsoft.NetworkCloud/clusterManagers`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/networkcloud/resource-manager/Microsoft.NetworkCloud/NetworkCloud/clustermanagers/ClusterManager.tsp#L24)
  - Scope: resource group scope
  - Resource instance path: `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.NetworkCloud/clusterManagers/{clusterManagerName}`
  - Operations:
    - [`createOrUpdate`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/networkcloud/resource-manager/Microsoft.NetworkCloud/NetworkCloud/clustermanagers/ClusterManager.tsp#L48) — `PUT` (createOrUpdate)
    - [`delete`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/networkcloud/resource-manager/Microsoft.NetworkCloud/NetworkCloud/clustermanagers/ClusterManager.tsp#L74) — `DELETE` (delete)
    - [`get`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/networkcloud/resource-manager/Microsoft.NetworkCloud/NetworkCloud/clustermanagers/ClusterManager.tsp#L43) — `GET` (read)
    - [`listByResourceGroup`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/networkcloud/resource-manager/Microsoft.NetworkCloud/NetworkCloud/clustermanagers/ClusterManager.tsp#L88) — `GET` (list)
    - [`listBySubscription`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/networkcloud/resource-manager/Microsoft.NetworkCloud/NetworkCloud/clustermanagers/ClusterManager.tsp#L100) — `GET` (list)
    - [`update`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/networkcloud/resource-manager/Microsoft.NetworkCloud/NetworkCloud/clustermanagers/ClusterManager.tsp#L60) — `PATCH` (update)
    - [`updateRelayPrivateEndpointConnection`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/networkcloud/resource-manager/Microsoft.NetworkCloud/NetworkCloud/clustermanagers/ClusterManager.tsp#L112) — `POST` (action)

### LRO-9E92A26B7476336A

**Operation:** [`Microsoft.NetworkCloud.BareMetalMachineKeySets.delete`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/networkcloud/resource-manager/Microsoft.NetworkCloud/NetworkCloud/clusters/BareMetalMachineKeySet.tsp#L76)<br>
**Location:** [`specification/networkcloud/resource-manager/Microsoft.NetworkCloud/NetworkCloud/clusters/BareMetalMachineKeySet.tsp:76:3`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/networkcloud/resource-manager/Microsoft.NetworkCloud/NetworkCloud/clusters/BareMetalMachineKeySet.tsp#L76)<br>
**HTTP:** `DELETE /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.NetworkCloud/clusters/{clusterName}/bareMetalMachineKeySets/{bareMetalMachineKeySetName}`<br>
**Diagnostic (warning, mismatchedDeleteOperation):** The final result type of operation delete does not match the resource type. Please use standard Async templates or set the FinalResult type in the 202 response to void.<br>
**Correlation:** `matched`<br>
**Recommendation (align-lro-final-result):** Preserve the HTTP response contract and existing polling headers. Set the final result to `void` in the 202 LRO response metadata, preferably through the standard async template. For an existing location-header override, use `ArmLroLocationHeader<FinalResult = void>` within the existing `LroHeaders` expression; retain other header intersections. For a low-level response, configure the corresponding accepted/created response header metadata instead of adding an unsupported template argument. Confirm this matches the service's final polling payload, compare emitted OpenAPI and generated SDK poller results, and recompile. This is a suggested, not applied or service-validated, fix.

**Evidence:**

- Resolved LRO final result: `Microsoft.NetworkCloud.OperationStatusResult`.
- HTTP responses: `202: void`, `204: void`, `*: Azure.ResourceManager.CommonTypes.ErrorResponse`.
- Rule-expected result: `void`.

**Authored declaration:**

```tsp
/**
   * Delete the bare metal machine key set of the provided cluster.
   */
  delete is ArmResourceDeleteWithoutOkAsync<
    BareMetalMachineKeySet,
    Parameters = {
      ...IfMatchParameter;
      ...IfNoneMatchParameter;
    },
    Response =
      | ArmDeleteAcceptedLroResponse<LroHeaders = ArmLroLocationHeader<FinalResult = OperationStatusResult>>
      | ArmDeletedNoContentResponse
  >
```

**Correlated resource records and operations:**

- [`Microsoft.NetworkCloud/clusters/bareMetalMachineKeySets`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/networkcloud/resource-manager/Microsoft.NetworkCloud/NetworkCloud/clusters/BareMetalMachineKeySet.tsp#L23)
  - Scope: resource group scope
  - Resource instance path: `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.NetworkCloud/clusters/{clusterName}/bareMetalMachineKeySets/{bareMetalMachineKeySetName}`
  - Operations:
    - [`createOrUpdate`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/networkcloud/resource-manager/Microsoft.NetworkCloud/NetworkCloud/clusters/BareMetalMachineKeySet.tsp#L44) — `PUT` (createOrUpdate)
    - [`delete`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/networkcloud/resource-manager/Microsoft.NetworkCloud/NetworkCloud/clusters/BareMetalMachineKeySet.tsp#L73) — `DELETE` (delete)
    - [`get`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/networkcloud/resource-manager/Microsoft.NetworkCloud/NetworkCloud/clusters/BareMetalMachineKeySet.tsp#L39) — `GET` (read)
    - [`listByCluster`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/networkcloud/resource-manager/Microsoft.NetworkCloud/NetworkCloud/clusters/BareMetalMachineKeySet.tsp#L87) — `GET` (list)
    - [`update`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/networkcloud/resource-manager/Microsoft.NetworkCloud/NetworkCloud/clusters/BareMetalMachineKeySet.tsp#L56) — `PATCH` (update)

### LRO-820C36EE678B0F3B

**Operation:** [`Microsoft.NetworkCloud.BmcKeySets.delete`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/networkcloud/resource-manager/Microsoft.NetworkCloud/NetworkCloud/clusters/BmcKeySet.tsp#L76)<br>
**Location:** [`specification/networkcloud/resource-manager/Microsoft.NetworkCloud/NetworkCloud/clusters/BmcKeySet.tsp:76:3`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/networkcloud/resource-manager/Microsoft.NetworkCloud/NetworkCloud/clusters/BmcKeySet.tsp#L76)<br>
**HTTP:** `DELETE /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.NetworkCloud/clusters/{clusterName}/bmcKeySets/{bmcKeySetName}`<br>
**Diagnostic (warning, mismatchedDeleteOperation):** The final result type of operation delete does not match the resource type. Please use standard Async templates or set the FinalResult type in the 202 response to void.<br>
**Correlation:** `matched`<br>
**Recommendation (align-lro-final-result):** Preserve the HTTP response contract and existing polling headers. Set the final result to `void` in the 202 LRO response metadata, preferably through the standard async template. For an existing location-header override, use `ArmLroLocationHeader<FinalResult = void>` within the existing `LroHeaders` expression; retain other header intersections. For a low-level response, configure the corresponding accepted/created response header metadata instead of adding an unsupported template argument. Confirm this matches the service's final polling payload, compare emitted OpenAPI and generated SDK poller results, and recompile. This is a suggested, not applied or service-validated, fix.

**Evidence:**

- Resolved LRO final result: `Microsoft.NetworkCloud.OperationStatusResult`.
- HTTP responses: `202: void`, `204: void`, `*: Azure.ResourceManager.CommonTypes.ErrorResponse`.
- Rule-expected result: `void`.

**Authored declaration:**

```tsp
/**
   * Delete the baseboard management controller key set of the provided cluster.
   */
  delete is ArmResourceDeleteWithoutOkAsync<
    BmcKeySet,
    Parameters = {
      ...IfMatchParameter;
      ...IfNoneMatchParameter;
    },
    Response =
      | ArmDeleteAcceptedLroResponse<LroHeaders = ArmLroLocationHeader<FinalResult = OperationStatusResult>>
      | ArmDeletedNoContentResponse
  >
```

**Correlated resource records and operations:**

- [`Microsoft.NetworkCloud/clusters/bmcKeySets`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/networkcloud/resource-manager/Microsoft.NetworkCloud/NetworkCloud/clusters/BmcKeySet.tsp#L23)
  - Scope: resource group scope
  - Resource instance path: `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.NetworkCloud/clusters/{clusterName}/bmcKeySets/{bmcKeySetName}`
  - Operations:
    - [`createOrUpdate`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/networkcloud/resource-manager/Microsoft.NetworkCloud/NetworkCloud/clusters/BmcKeySet.tsp#L44) — `PUT` (createOrUpdate)
    - [`delete`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/networkcloud/resource-manager/Microsoft.NetworkCloud/NetworkCloud/clusters/BmcKeySet.tsp#L73) — `DELETE` (delete)
    - [`get`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/networkcloud/resource-manager/Microsoft.NetworkCloud/NetworkCloud/clusters/BmcKeySet.tsp#L39) — `GET` (read)
    - [`listByCluster`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/networkcloud/resource-manager/Microsoft.NetworkCloud/NetworkCloud/clusters/BmcKeySet.tsp#L87) — `GET` (list)
    - [`update`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/networkcloud/resource-manager/Microsoft.NetworkCloud/NetworkCloud/clusters/BmcKeySet.tsp#L56) — `PATCH` (update)

### LRO-CB535BDB7CE6467E

**Operation:** [`Microsoft.NetworkCloud.Clusters.delete`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/networkcloud/resource-manager/Microsoft.NetworkCloud/NetworkCloud/clusters/Cluster.tsp#L82)<br>
**Location:** [`specification/networkcloud/resource-manager/Microsoft.NetworkCloud/NetworkCloud/clusters/Cluster.tsp:82:3`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/networkcloud/resource-manager/Microsoft.NetworkCloud/NetworkCloud/clusters/Cluster.tsp#L82)<br>
**HTTP:** `DELETE /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.NetworkCloud/clusters/{clusterName}`<br>
**Diagnostic (warning, mismatchedDeleteOperation):** The final result type of operation delete does not match the resource type. Please use standard Async templates or set the FinalResult type in the 202 response to void.<br>
**Correlation:** `matched`<br>
**Recommendation (align-lro-final-result):** Preserve the HTTP response contract and existing polling headers. Set the final result to `void` in the 202 LRO response metadata, preferably through the standard async template. For an existing location-header override, use `ArmLroLocationHeader<FinalResult = void>` within the existing `LroHeaders` expression; retain other header intersections. For a low-level response, configure the corresponding accepted/created response header metadata instead of adding an unsupported template argument. Confirm this matches the service's final polling payload, compare emitted OpenAPI and generated SDK poller results, and recompile. This is a suggested, not applied or service-validated, fix.

**Evidence:**

- Resolved LRO final result: `Microsoft.NetworkCloud.OperationStatusResult`.
- HTTP responses: `202: void`, `204: void`, `*: Azure.ResourceManager.CommonTypes.ErrorResponse`.
- Rule-expected result: `void`.

**Authored declaration:**

```tsp
/**
   * Delete the provided cluster.
   */
  delete is ArmResourceDeleteWithoutOkAsync<
    Cluster,
    Parameters = {
      ...IfMatchParameter;
      ...IfNoneMatchParameter;
    },
    Response =
      | ArmDeleteAcceptedLroResponse<LroHeaders = ArmLroLocationHeader<FinalResult = OperationStatusResult>>
      | ArmDeletedNoContentResponse
  >
```

**Correlated resource records and operations:**

- [`Microsoft.NetworkCloud/clusters`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/networkcloud/resource-manager/Microsoft.NetworkCloud/NetworkCloud/clusters/Cluster.tsp#L22)
  - Scope: resource group scope
  - Resource instance path: `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.NetworkCloud/clusters/{clusterName}`
  - Operations:
    - [`continueUpdateVersion`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/networkcloud/resource-manager/Microsoft.NetworkCloud/NetworkCloud/clusters/Cluster.tsp#L117) — `POST` (action)
    - [`createOrUpdate`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/networkcloud/resource-manager/Microsoft.NetworkCloud/NetworkCloud/clusters/Cluster.tsp#L50) — `PUT` (createOrUpdate)
    - [`delete`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/networkcloud/resource-manager/Microsoft.NetworkCloud/NetworkCloud/clusters/Cluster.tsp#L79) — `DELETE` (delete)
    - [`deploy`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/networkcloud/resource-manager/Microsoft.NetworkCloud/NetworkCloud/clusters/Cluster.tsp#L126) — `POST` (action)
    - [`get`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/networkcloud/resource-manager/Microsoft.NetworkCloud/NetworkCloud/clusters/Cluster.tsp#L45) — `GET` (read)
    - [`inspect`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/networkcloud/resource-manager/Microsoft.NetworkCloud/NetworkCloud/clusters/Cluster.tsp#L136) — `POST` (action)
    - [`listByResourceGroup`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/networkcloud/resource-manager/Microsoft.NetworkCloud/NetworkCloud/clusters/Cluster.tsp#L93) — `GET` (list)
    - [`listBySubscription`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/networkcloud/resource-manager/Microsoft.NetworkCloud/NetworkCloud/clusters/Cluster.tsp#L105) — `GET` (list)
    - [`rotateCredential`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/networkcloud/resource-manager/Microsoft.NetworkCloud/NetworkCloud/clusters/Cluster.tsp#L147) — `POST` (action)
    - [`scanRuntime`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/networkcloud/resource-manager/Microsoft.NetworkCloud/NetworkCloud/clusters/Cluster.tsp#L157) — `POST` (action)
    - [`update`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/networkcloud/resource-manager/Microsoft.NetworkCloud/NetworkCloud/clusters/Cluster.tsp#L62) — `PATCH` (update)
    - [`updateVersion`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/networkcloud/resource-manager/Microsoft.NetworkCloud/NetworkCloud/clusters/Cluster.tsp#L167) — `POST` (action)

### LRO-73BCC71BBAC8024E

**Operation:** [`Microsoft.NetworkCloud.ClusterMetricsConfigurations.delete`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/networkcloud/resource-manager/Microsoft.NetworkCloud/NetworkCloud/clusters/ClusterMetricsConfiguration.tsp#L85)<br>
**Location:** [`specification/networkcloud/resource-manager/Microsoft.NetworkCloud/NetworkCloud/clusters/ClusterMetricsConfiguration.tsp:85:3`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/networkcloud/resource-manager/Microsoft.NetworkCloud/NetworkCloud/clusters/ClusterMetricsConfiguration.tsp#L85)<br>
**HTTP:** `DELETE /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.NetworkCloud/clusters/{clusterName}/metricsConfigurations/{metricsConfigurationName}`<br>
**Diagnostic (warning, mismatchedDeleteOperation):** The final result type of operation delete does not match the resource type. Please use standard Async templates or set the FinalResult type in the 202 response to void.<br>
**Correlation:** `matched`<br>
**Recommendation (align-lro-final-result):** Preserve the HTTP response contract and existing polling headers. Set the final result to `void` in the 202 LRO response metadata, preferably through the standard async template. For an existing location-header override, use `ArmLroLocationHeader<FinalResult = void>` within the existing `LroHeaders` expression; retain other header intersections. For a low-level response, configure the corresponding accepted/created response header metadata instead of adding an unsupported template argument. Confirm this matches the service's final polling payload, compare emitted OpenAPI and generated SDK poller results, and recompile. This is a suggested, not applied or service-validated, fix.

**Evidence:**

- Resolved LRO final result: `Microsoft.NetworkCloud.OperationStatusResult`.
- HTTP responses: `202: void`, `204: void`, `*: Azure.ResourceManager.CommonTypes.ErrorResponse`.
- Rule-expected result: `void`.

**Authored declaration:**

```tsp
/**
   * Delete the metrics configuration of the provided cluster.
   */
  #suppress "@azure-tools/typespec-azure-core/no-openapi" "non-standard operations"
  @operationId("MetricsConfigurations_Delete")
  delete is ArmResourceDeleteWithoutOkAsync<
    ClusterMetricsConfiguration,
    Parameters = {
      ...IfMatchParameter;
      ...IfNoneMatchParameter;
    },
    Response =
      | ArmDeleteAcceptedLroResponse<LroHeaders = ArmLroLocationHeader<FinalResult = OperationStatusResult>>
      | ArmDeletedNoContentResponse
  >
```

**Correlated resource records and operations:**

- [`Microsoft.NetworkCloud/clusters/metricsConfigurations`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/networkcloud/resource-manager/Microsoft.NetworkCloud/NetworkCloud/clusters/ClusterMetricsConfiguration.tsp#L24)
  - Scope: resource group scope
  - Resource instance path: `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.NetworkCloud/clusters/{clusterName}/metricsConfigurations/{metricsConfigurationName}`
  - Operations:
    - [`createOrUpdate`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/networkcloud/resource-manager/Microsoft.NetworkCloud/NetworkCloud/clusters/ClusterMetricsConfiguration.tsp#L47) — `PUT` (createOrUpdate)
    - [`delete`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/networkcloud/resource-manager/Microsoft.NetworkCloud/NetworkCloud/clusters/ClusterMetricsConfiguration.tsp#L80) — `DELETE` (delete)
    - [`get`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/networkcloud/resource-manager/Microsoft.NetworkCloud/NetworkCloud/clusters/ClusterMetricsConfiguration.tsp#L40) — `GET` (read)
    - [`listByCluster`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/networkcloud/resource-manager/Microsoft.NetworkCloud/NetworkCloud/clusters/ClusterMetricsConfiguration.tsp#L96) — `GET` (list)
    - [`update`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/networkcloud/resource-manager/Microsoft.NetworkCloud/NetworkCloud/clusters/ClusterMetricsConfiguration.tsp#L61) — `PATCH` (update)

### LRO-87AAEC729E37C5ED

**Operation:** [`Microsoft.NetworkCloud.AgentPools.delete`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/networkcloud/resource-manager/Microsoft.NetworkCloud/NetworkCloud/kubernetesclusters/AgentPool.tsp#L76)<br>
**Location:** [`specification/networkcloud/resource-manager/Microsoft.NetworkCloud/NetworkCloud/kubernetesclusters/AgentPool.tsp:76:3`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/networkcloud/resource-manager/Microsoft.NetworkCloud/NetworkCloud/kubernetesclusters/AgentPool.tsp#L76)<br>
**HTTP:** `DELETE /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.NetworkCloud/kubernetesClusters/{kubernetesClusterName}/agentPools/{agentPoolName}`<br>
**Diagnostic (warning, mismatchedDeleteOperation):** The final result type of operation delete does not match the resource type. Please use standard Async templates or set the FinalResult type in the 202 response to void.<br>
**Correlation:** `matched`<br>
**Recommendation (align-lro-final-result):** Preserve the HTTP response contract and existing polling headers. Set the final result to `void` in the 202 LRO response metadata, preferably through the standard async template. For an existing location-header override, use `ArmLroLocationHeader<FinalResult = void>` within the existing `LroHeaders` expression; retain other header intersections. For a low-level response, configure the corresponding accepted/created response header metadata instead of adding an unsupported template argument. Confirm this matches the service's final polling payload, compare emitted OpenAPI and generated SDK poller results, and recompile. This is a suggested, not applied or service-validated, fix.

**Evidence:**

- Resolved LRO final result: `Microsoft.NetworkCloud.OperationStatusResult`.
- HTTP responses: `202: void`, `204: void`, `*: Azure.ResourceManager.CommonTypes.ErrorResponse`.
- Rule-expected result: `void`.

**Authored declaration:**

```tsp
/**
   * Delete the provided Kubernetes cluster agent pool.
   */
  delete is ArmResourceDeleteWithoutOkAsync<
    AgentPool,
    Parameters = {
      ...IfMatchParameter;
      ...IfNoneMatchParameter;
    },
    Response =
      | ArmDeleteAcceptedLroResponse<LroHeaders = ArmLroLocationHeader<FinalResult = OperationStatusResult>>
      | ArmDeletedNoContentResponse
  >
```

**Correlated resource records and operations:**

- [`Microsoft.NetworkCloud/kubernetesClusters/agentPools`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/networkcloud/resource-manager/Microsoft.NetworkCloud/NetworkCloud/kubernetesclusters/AgentPool.tsp#L23)
  - Scope: resource group scope
  - Resource instance path: `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.NetworkCloud/kubernetesClusters/{kubernetesClusterName}/agentPools/{agentPoolName}`
  - Operations:
    - [`createOrUpdate`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/networkcloud/resource-manager/Microsoft.NetworkCloud/NetworkCloud/kubernetesclusters/AgentPool.tsp#L44) — `PUT` (createOrUpdate)
    - [`delete`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/networkcloud/resource-manager/Microsoft.NetworkCloud/NetworkCloud/kubernetesclusters/AgentPool.tsp#L73) — `DELETE` (delete)
    - [`get`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/networkcloud/resource-manager/Microsoft.NetworkCloud/NetworkCloud/kubernetesclusters/AgentPool.tsp#L39) — `GET` (read)
    - [`listByKubernetesCluster`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/networkcloud/resource-manager/Microsoft.NetworkCloud/NetworkCloud/kubernetesclusters/AgentPool.tsp#L87) — `GET` (list)
    - [`update`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/networkcloud/resource-manager/Microsoft.NetworkCloud/NetworkCloud/kubernetesclusters/AgentPool.tsp#L56) — `PATCH` (update)

### LRO-F4BAF687D6C9074D

**Operation:** [`Microsoft.NetworkCloud.KubernetesClusters.delete`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/networkcloud/resource-manager/Microsoft.NetworkCloud/NetworkCloud/kubernetesclusters/KubernetesCluster.tsp#L74)<br>
**Location:** [`specification/networkcloud/resource-manager/Microsoft.NetworkCloud/NetworkCloud/kubernetesclusters/KubernetesCluster.tsp:74:3`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/networkcloud/resource-manager/Microsoft.NetworkCloud/NetworkCloud/kubernetesclusters/KubernetesCluster.tsp#L74)<br>
**HTTP:** `DELETE /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.NetworkCloud/kubernetesClusters/{kubernetesClusterName}`<br>
**Diagnostic (warning, mismatchedDeleteOperation):** The final result type of operation delete does not match the resource type. Please use standard Async templates or set the FinalResult type in the 202 response to void.<br>
**Correlation:** `matched`<br>
**Recommendation (align-lro-final-result):** Preserve the HTTP response contract and existing polling headers. Set the final result to `void` in the 202 LRO response metadata, preferably through the standard async template. For an existing location-header override, use `ArmLroLocationHeader<FinalResult = void>` within the existing `LroHeaders` expression; retain other header intersections. For a low-level response, configure the corresponding accepted/created response header metadata instead of adding an unsupported template argument. Confirm this matches the service's final polling payload, compare emitted OpenAPI and generated SDK poller results, and recompile. This is a suggested, not applied or service-validated, fix.

**Evidence:**

- Resolved LRO final result: `Microsoft.NetworkCloud.OperationStatusResult`.
- HTTP responses: `202: void`, `204: void`, `*: Azure.ResourceManager.CommonTypes.ErrorResponse`.
- Rule-expected result: `void`.

**Authored declaration:**

```tsp
/**
   * Delete the provided Kubernetes cluster.
   */
  delete is ArmResourceDeleteWithoutOkAsync<
    KubernetesCluster,
    Parameters = {
      ...IfMatchParameter;
      ...IfNoneMatchParameter;
    },
    Response =
      | ArmDeleteAcceptedLroResponse<LroHeaders = ArmLroLocationHeader<FinalResult = OperationStatusResult>>
      | ArmDeletedNoContentResponse
  >
```

**Correlated resource records and operations:**

- [`Microsoft.NetworkCloud/kubernetesClusters`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/networkcloud/resource-manager/Microsoft.NetworkCloud/NetworkCloud/kubernetesclusters/KubernetesCluster.tsp#L22)
  - Scope: resource group scope
  - Resource instance path: `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.NetworkCloud/kubernetesClusters/{kubernetesClusterName}`
  - Operations:
    - [`createOrUpdate`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/networkcloud/resource-manager/Microsoft.NetworkCloud/NetworkCloud/kubernetesclusters/KubernetesCluster.tsp#L42) — `PUT` (createOrUpdate)
    - [`delete`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/networkcloud/resource-manager/Microsoft.NetworkCloud/NetworkCloud/kubernetesclusters/KubernetesCluster.tsp#L71) — `DELETE` (delete)
    - [`get`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/networkcloud/resource-manager/Microsoft.NetworkCloud/NetworkCloud/kubernetesclusters/KubernetesCluster.tsp#L37) — `GET` (read)
    - [`listByResourceGroup`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/networkcloud/resource-manager/Microsoft.NetworkCloud/NetworkCloud/kubernetesclusters/KubernetesCluster.tsp#L85) — `GET` (list)
    - [`listBySubscription`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/networkcloud/resource-manager/Microsoft.NetworkCloud/NetworkCloud/kubernetesclusters/KubernetesCluster.tsp#L97) — `GET` (list)
    - [`restartNode`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/networkcloud/resource-manager/Microsoft.NetworkCloud/NetworkCloud/kubernetesclusters/KubernetesCluster.tsp#L109) — `POST` (action)
    - [`update`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/networkcloud/resource-manager/Microsoft.NetworkCloud/NetworkCloud/kubernetesclusters/KubernetesCluster.tsp#L54) — `PATCH` (update)

### LRO-4B5A51B2222DA9DA

**Operation:** [`Microsoft.NetworkCloud.KubernetesClusterFeatures.delete`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/networkcloud/resource-manager/Microsoft.NetworkCloud/NetworkCloud/kubernetesclusters/KubernetesClusterFeature.tsp#L73)<br>
**Location:** [`specification/networkcloud/resource-manager/Microsoft.NetworkCloud/NetworkCloud/kubernetesclusters/KubernetesClusterFeature.tsp:73:3`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/networkcloud/resource-manager/Microsoft.NetworkCloud/NetworkCloud/kubernetesclusters/KubernetesClusterFeature.tsp#L73)<br>
**HTTP:** `DELETE /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.NetworkCloud/kubernetesClusters/{kubernetesClusterName}/features/{featureName}`<br>
**Diagnostic (warning, mismatchedDeleteOperation):** The final result type of operation delete does not match the resource type. Please use standard Async templates or set the FinalResult type in the 202 response to void.<br>
**Correlation:** `matched`<br>
**Recommendation (align-lro-final-result):** Preserve the HTTP response contract and existing polling headers. Set the final result to `void` in the 202 LRO response metadata, preferably through the standard async template. For an existing location-header override, use `ArmLroLocationHeader<FinalResult = void>` within the existing `LroHeaders` expression; retain other header intersections. For a low-level response, configure the corresponding accepted/created response header metadata instead of adding an unsupported template argument. Confirm this matches the service's final polling payload, compare emitted OpenAPI and generated SDK poller results, and recompile. This is a suggested, not applied or service-validated, fix.

**Evidence:**

- Resolved LRO final result: `Microsoft.NetworkCloud.OperationStatusResult`.
- HTTP responses: `202: void`, `204: void`, `*: Azure.ResourceManager.CommonTypes.ErrorResponse`.
- Rule-expected result: `void`.

**Authored declaration:**

```tsp
/**
   * Delete the provided Kubernetes cluster feature.
   */
  delete is ArmResourceDeleteWithoutOkAsync<
    KubernetesClusterFeature,
    Parameters = {
      ...IfMatchParameter;
      ...IfNoneMatchParameter;
    },
    Response =
      | ArmDeleteAcceptedLroResponse<LroHeaders = ArmLroLocationHeader<FinalResult = OperationStatusResult>>
      | ArmDeletedNoContentResponse
  >
```

**Correlated resource records and operations:**

- [`Microsoft.NetworkCloud/kubernetesClusters/features`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/networkcloud/resource-manager/Microsoft.NetworkCloud/NetworkCloud/kubernetesclusters/KubernetesClusterFeature.tsp#L23)
  - Scope: resource group scope
  - Resource instance path: `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.NetworkCloud/kubernetesClusters/{kubernetesClusterName}/features/{featureName}`
  - Operations:
    - [`createOrUpdate`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/networkcloud/resource-manager/Microsoft.NetworkCloud/NetworkCloud/kubernetesclusters/KubernetesClusterFeature.tsp#L41) — `PUT` (createOrUpdate)
    - [`delete`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/networkcloud/resource-manager/Microsoft.NetworkCloud/NetworkCloud/kubernetesclusters/KubernetesClusterFeature.tsp#L70) — `DELETE` (delete)
    - [`get`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/networkcloud/resource-manager/Microsoft.NetworkCloud/NetworkCloud/kubernetesclusters/KubernetesClusterFeature.tsp#L36) — `GET` (read)
    - [`listByKubernetesCluster`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/networkcloud/resource-manager/Microsoft.NetworkCloud/NetworkCloud/kubernetesclusters/KubernetesClusterFeature.tsp#L84) — `GET` (list)
    - [`update`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/networkcloud/resource-manager/Microsoft.NetworkCloud/NetworkCloud/kubernetesclusters/KubernetesClusterFeature.tsp#L53) — `PATCH` (update)

### LRO-C6D208B60B3A7F01

**Operation:** [`Microsoft.NetworkCloud.KubernetesVersions.delete`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/networkcloud/resource-manager/Microsoft.NetworkCloud/NetworkCloud/kubernetesclusters/KubernetesVersion.tsp#L77)<br>
**Location:** [`specification/networkcloud/resource-manager/Microsoft.NetworkCloud/NetworkCloud/kubernetesclusters/KubernetesVersion.tsp:77:3`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/networkcloud/resource-manager/Microsoft.NetworkCloud/NetworkCloud/kubernetesclusters/KubernetesVersion.tsp#L77)<br>
**HTTP:** `DELETE /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.NetworkCloud/kubernetesVersions/{kubernetesVersionName}`<br>
**Diagnostic (warning, mismatchedDeleteOperation):** The final result type of operation delete does not match the resource type. Please use standard Async templates or set the FinalResult type in the 202 response to void.<br>
**Correlation:** `matched`<br>
**Recommendation (align-lro-final-result):** Preserve the HTTP response contract and existing polling headers. Set the final result to `void` in the 202 LRO response metadata, preferably through the standard async template. For an existing location-header override, use `ArmLroLocationHeader<FinalResult = void>` within the existing `LroHeaders` expression; retain other header intersections. For a low-level response, configure the corresponding accepted/created response header metadata instead of adding an unsupported template argument. Confirm this matches the service's final polling payload, compare emitted OpenAPI and generated SDK poller results, and recompile. This is a suggested, not applied or service-validated, fix.

**Evidence:**

- Resolved LRO final result: `Microsoft.NetworkCloud.OperationStatusResult`.
- HTTP responses: `202: void`, `204: void`, `*: Azure.ResourceManager.CommonTypes.ErrorResponse`.
- Rule-expected result: `void`.

**Authored declaration:**

```tsp
/**
   * Delete the specified Kubernetes version resource.
   */
  delete is ArmResourceDeleteWithoutOkAsync<
    KubernetesVersion,
    Parameters = {
      ...IfMatchParameter;
      ...IfNoneMatchParameter;
    },
    Response =
      | ArmDeleteAcceptedLroResponse<LroHeaders = ArmLroLocationHeader<FinalResult = OperationStatusResult>>
      | ArmDeletedNoContentResponse
  >
```

**Correlated resource records and operations:**

- [`Microsoft.NetworkCloud/kubernetesVersions`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/networkcloud/resource-manager/Microsoft.NetworkCloud/NetworkCloud/kubernetesclusters/KubernetesVersion.tsp#L23)
  - Scope: resource group scope
  - Resource instance path: `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.NetworkCloud/kubernetesVersions/{kubernetesVersionName}`
  - Operations:
    - [`createOrUpdate`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/networkcloud/resource-manager/Microsoft.NetworkCloud/NetworkCloud/kubernetesclusters/KubernetesVersion.tsp#L45) — `PUT` (createOrUpdate)
    - [`delete`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/networkcloud/resource-manager/Microsoft.NetworkCloud/NetworkCloud/kubernetesclusters/KubernetesVersion.tsp#L74) — `DELETE` (delete)
    - [`get`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/networkcloud/resource-manager/Microsoft.NetworkCloud/NetworkCloud/kubernetesclusters/KubernetesVersion.tsp#L40) — `GET` (read)
    - [`listByResourceGroup`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/networkcloud/resource-manager/Microsoft.NetworkCloud/NetworkCloud/kubernetesclusters/KubernetesVersion.tsp#L88) — `GET` (list)
    - [`listBySubscription`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/networkcloud/resource-manager/Microsoft.NetworkCloud/NetworkCloud/kubernetesclusters/KubernetesVersion.tsp#L100) — `GET` (list)
    - [`update`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/networkcloud/resource-manager/Microsoft.NetworkCloud/NetworkCloud/kubernetesclusters/KubernetesVersion.tsp#L57) — `PATCH` (update)

### LRO-64B73E27B1D2B111

**Operation:** [`Microsoft.NetworkCloud.L2Networks.delete`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/networkcloud/resource-manager/Microsoft.NetworkCloud/NetworkCloud/networks/L2Network.tsp#L70)<br>
**Location:** [`specification/networkcloud/resource-manager/Microsoft.NetworkCloud/NetworkCloud/networks/L2Network.tsp:70:3`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/networkcloud/resource-manager/Microsoft.NetworkCloud/NetworkCloud/networks/L2Network.tsp#L70)<br>
**HTTP:** `DELETE /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.NetworkCloud/l2Networks/{l2NetworkName}`<br>
**Diagnostic (warning, mismatchedDeleteOperation):** The final result type of operation delete does not match the resource type. Please use standard Async templates or set the FinalResult type in the 202 response to void.<br>
**Correlation:** `matched`<br>
**Recommendation (align-lro-final-result):** Preserve the HTTP response contract and existing polling headers. Set the final result to `void` in the 202 LRO response metadata, preferably through the standard async template. For an existing location-header override, use `ArmLroLocationHeader<FinalResult = void>` within the existing `LroHeaders` expression; retain other header intersections. For a low-level response, configure the corresponding accepted/created response header metadata instead of adding an unsupported template argument. Confirm this matches the service's final polling payload, compare emitted OpenAPI and generated SDK poller results, and recompile. This is a suggested, not applied or service-validated, fix.

**Evidence:**

- Resolved LRO final result: `Microsoft.NetworkCloud.OperationStatusResult`.
- HTTP responses: `202: void`, `204: void`, `*: Azure.ResourceManager.CommonTypes.ErrorResponse`.
- Rule-expected result: `void`.

**Authored declaration:**

```tsp
/**
   * Delete the provided layer 2 (L2) network.
   */
  delete is ArmResourceDeleteWithoutOkAsync<
    L2Network,
    Parameters = {
      ...IfMatchParameter;
      ...IfNoneMatchParameter;
    },
    Response =
      | ArmDeleteAcceptedLroResponse<LroHeaders = ArmLroLocationHeader<FinalResult = OperationStatusResult>>
      | ArmDeletedNoContentResponse
  >
```

**Correlated resource records and operations:**

- [`Microsoft.NetworkCloud/l2Networks`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/networkcloud/resource-manager/Microsoft.NetworkCloud/NetworkCloud/networks/L2Network.tsp#L21)
  - Scope: resource group scope
  - Resource instance path: `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.NetworkCloud/l2Networks/{l2NetworkName}`
  - Operations:
    - [`createOrUpdate`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/networkcloud/resource-manager/Microsoft.NetworkCloud/NetworkCloud/networks/L2Network.tsp#L41) — `PUT` (createOrUpdate)
    - [`delete`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/networkcloud/resource-manager/Microsoft.NetworkCloud/NetworkCloud/networks/L2Network.tsp#L67) — `DELETE` (delete)
    - [`get`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/networkcloud/resource-manager/Microsoft.NetworkCloud/NetworkCloud/networks/L2Network.tsp#L36) — `GET` (read)
    - [`listByResourceGroup`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/networkcloud/resource-manager/Microsoft.NetworkCloud/NetworkCloud/networks/L2Network.tsp#L81) — `GET` (list)
    - [`listBySubscription`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/networkcloud/resource-manager/Microsoft.NetworkCloud/NetworkCloud/networks/L2Network.tsp#L93) — `GET` (list)
    - [`update`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/networkcloud/resource-manager/Microsoft.NetworkCloud/NetworkCloud/networks/L2Network.tsp#L53) — `PATCH` (update)

### LRO-3E9FD2F935F4D9D4

**Operation:** [`Microsoft.NetworkCloud.L3Networks.delete`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/networkcloud/resource-manager/Microsoft.NetworkCloud/NetworkCloud/networks/L3Network.tsp#L70)<br>
**Location:** [`specification/networkcloud/resource-manager/Microsoft.NetworkCloud/NetworkCloud/networks/L3Network.tsp:70:3`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/networkcloud/resource-manager/Microsoft.NetworkCloud/NetworkCloud/networks/L3Network.tsp#L70)<br>
**HTTP:** `DELETE /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.NetworkCloud/l3Networks/{l3NetworkName}`<br>
**Diagnostic (warning, mismatchedDeleteOperation):** The final result type of operation delete does not match the resource type. Please use standard Async templates or set the FinalResult type in the 202 response to void.<br>
**Correlation:** `matched`<br>
**Recommendation (align-lro-final-result):** Preserve the HTTP response contract and existing polling headers. Set the final result to `void` in the 202 LRO response metadata, preferably through the standard async template. For an existing location-header override, use `ArmLroLocationHeader<FinalResult = void>` within the existing `LroHeaders` expression; retain other header intersections. For a low-level response, configure the corresponding accepted/created response header metadata instead of adding an unsupported template argument. Confirm this matches the service's final polling payload, compare emitted OpenAPI and generated SDK poller results, and recompile. This is a suggested, not applied or service-validated, fix.

**Evidence:**

- Resolved LRO final result: `Microsoft.NetworkCloud.OperationStatusResult`.
- HTTP responses: `202: void`, `204: void`, `*: Azure.ResourceManager.CommonTypes.ErrorResponse`.
- Rule-expected result: `void`.

**Authored declaration:**

```tsp
/**
   * Delete the provided layer 3 (L3) network.
   */
  delete is ArmResourceDeleteWithoutOkAsync<
    L3Network,
    Parameters = {
      ...IfMatchParameter;
      ...IfNoneMatchParameter;
    },
    Response =
      | ArmDeleteAcceptedLroResponse<LroHeaders = ArmLroLocationHeader<FinalResult = OperationStatusResult>>
      | ArmDeletedNoContentResponse
  >
```

**Correlated resource records and operations:**

- [`Microsoft.NetworkCloud/l3Networks`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/networkcloud/resource-manager/Microsoft.NetworkCloud/NetworkCloud/networks/L3Network.tsp#L21)
  - Scope: resource group scope
  - Resource instance path: `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.NetworkCloud/l3Networks/{l3NetworkName}`
  - Operations:
    - [`createOrUpdate`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/networkcloud/resource-manager/Microsoft.NetworkCloud/NetworkCloud/networks/L3Network.tsp#L41) — `PUT` (createOrUpdate)
    - [`delete`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/networkcloud/resource-manager/Microsoft.NetworkCloud/NetworkCloud/networks/L3Network.tsp#L67) — `DELETE` (delete)
    - [`get`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/networkcloud/resource-manager/Microsoft.NetworkCloud/NetworkCloud/networks/L3Network.tsp#L36) — `GET` (read)
    - [`listByResourceGroup`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/networkcloud/resource-manager/Microsoft.NetworkCloud/NetworkCloud/networks/L3Network.tsp#L81) — `GET` (list)
    - [`listBySubscription`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/networkcloud/resource-manager/Microsoft.NetworkCloud/NetworkCloud/networks/L3Network.tsp#L93) — `GET` (list)
    - [`update`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/networkcloud/resource-manager/Microsoft.NetworkCloud/NetworkCloud/networks/L3Network.tsp#L53) — `PATCH` (update)

### LRO-8FF60CE73711CE3E

**Operation:** [`Microsoft.NetworkCloud.TrunkedNetworks.delete`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/networkcloud/resource-manager/Microsoft.NetworkCloud/NetworkCloud/networks/TrunkedNetwork.tsp#L70)<br>
**Location:** [`specification/networkcloud/resource-manager/Microsoft.NetworkCloud/NetworkCloud/networks/TrunkedNetwork.tsp:70:3`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/networkcloud/resource-manager/Microsoft.NetworkCloud/NetworkCloud/networks/TrunkedNetwork.tsp#L70)<br>
**HTTP:** `DELETE /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.NetworkCloud/trunkedNetworks/{trunkedNetworkName}`<br>
**Diagnostic (warning, mismatchedDeleteOperation):** The final result type of operation delete does not match the resource type. Please use standard Async templates or set the FinalResult type in the 202 response to void.<br>
**Correlation:** `matched`<br>
**Recommendation (align-lro-final-result):** Preserve the HTTP response contract and existing polling headers. Set the final result to `void` in the 202 LRO response metadata, preferably through the standard async template. For an existing location-header override, use `ArmLroLocationHeader<FinalResult = void>` within the existing `LroHeaders` expression; retain other header intersections. For a low-level response, configure the corresponding accepted/created response header metadata instead of adding an unsupported template argument. Confirm this matches the service's final polling payload, compare emitted OpenAPI and generated SDK poller results, and recompile. This is a suggested, not applied or service-validated, fix.

**Evidence:**

- Resolved LRO final result: `Microsoft.NetworkCloud.OperationStatusResult`.
- HTTP responses: `202: void`, `204: void`, `*: Azure.ResourceManager.CommonTypes.ErrorResponse`.
- Rule-expected result: `void`.

**Authored declaration:**

```tsp
/**
   * Delete the provided trunked network.
   */
  delete is ArmResourceDeleteWithoutOkAsync<
    TrunkedNetwork,
    Parameters = {
      ...IfMatchParameter;
      ...IfNoneMatchParameter;
    },
    Response =
      | ArmDeleteAcceptedLroResponse<LroHeaders = ArmLroLocationHeader<FinalResult = OperationStatusResult>>
      | ArmDeletedNoContentResponse
  >
```

**Correlated resource records and operations:**

- [`Microsoft.NetworkCloud/trunkedNetworks`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/networkcloud/resource-manager/Microsoft.NetworkCloud/NetworkCloud/networks/TrunkedNetwork.tsp#L21)
  - Scope: resource group scope
  - Resource instance path: `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.NetworkCloud/trunkedNetworks/{trunkedNetworkName}`
  - Operations:
    - [`createOrUpdate`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/networkcloud/resource-manager/Microsoft.NetworkCloud/NetworkCloud/networks/TrunkedNetwork.tsp#L41) — `PUT` (createOrUpdate)
    - [`delete`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/networkcloud/resource-manager/Microsoft.NetworkCloud/NetworkCloud/networks/TrunkedNetwork.tsp#L67) — `DELETE` (delete)
    - [`get`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/networkcloud/resource-manager/Microsoft.NetworkCloud/NetworkCloud/networks/TrunkedNetwork.tsp#L36) — `GET` (read)
    - [`listByResourceGroup`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/networkcloud/resource-manager/Microsoft.NetworkCloud/NetworkCloud/networks/TrunkedNetwork.tsp#L81) — `GET` (list)
    - [`listBySubscription`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/networkcloud/resource-manager/Microsoft.NetworkCloud/NetworkCloud/networks/TrunkedNetwork.tsp#L93) — `GET` (list)
    - [`update`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/networkcloud/resource-manager/Microsoft.NetworkCloud/NetworkCloud/networks/TrunkedNetwork.tsp#L53) — `PATCH` (update)

### LRO-2DF4187540BC133D

**Operation:** [`Microsoft.NetworkCloud.Racks.delete`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/networkcloud/resource-manager/Microsoft.NetworkCloud/NetworkCloud/racks/Rack.tsp#L70)<br>
**Location:** [`specification/networkcloud/resource-manager/Microsoft.NetworkCloud/NetworkCloud/racks/Rack.tsp:70:3`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/networkcloud/resource-manager/Microsoft.NetworkCloud/NetworkCloud/racks/Rack.tsp#L70)<br>
**HTTP:** `DELETE /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.NetworkCloud/racks/{rackName}`<br>
**Diagnostic (warning, mismatchedDeleteOperation):** The final result type of operation delete does not match the resource type. Please use standard Async templates or set the FinalResult type in the 202 response to void.<br>
**Correlation:** `matched`<br>
**Recommendation (align-lro-final-result):** Preserve the HTTP response contract and existing polling headers. Set the final result to `void` in the 202 LRO response metadata, preferably through the standard async template. For an existing location-header override, use `ArmLroLocationHeader<FinalResult = void>` within the existing `LroHeaders` expression; retain other header intersections. For a low-level response, configure the corresponding accepted/created response header metadata instead of adding an unsupported template argument. Confirm this matches the service's final polling payload, compare emitted OpenAPI and generated SDK poller results, and recompile. This is a suggested, not applied or service-validated, fix.

**Evidence:**

- Resolved LRO final result: `Microsoft.NetworkCloud.OperationStatusResult`.
- HTTP responses: `202: void`, `204: void`, `*: Azure.ResourceManager.CommonTypes.ErrorResponse`.
- Rule-expected result: `void`.

**Authored declaration:**

```tsp
/**
   * Delete the provided rack. All customer initiated requests will be rejected as the life cycle of this resource is managed by the system.
   */
  delete is ArmResourceDeleteWithoutOkAsync<
    Rack,
    Parameters = {
      ...IfMatchParameter;
      ...IfNoneMatchParameter;
    },
    Response =
      | ArmDeleteAcceptedLroResponse<LroHeaders = ArmLroLocationHeader<FinalResult = OperationStatusResult>>
      | ArmDeletedNoContentResponse
  >
```

**Correlated resource records and operations:**

- [`Microsoft.NetworkCloud/racks`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/networkcloud/resource-manager/Microsoft.NetworkCloud/NetworkCloud/racks/Rack.tsp#L21)
  - Scope: resource group scope
  - Resource instance path: `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.NetworkCloud/racks/{rackName}`
  - Operations:
    - [`createOrUpdate`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/networkcloud/resource-manager/Microsoft.NetworkCloud/NetworkCloud/racks/Rack.tsp#L38) — `PUT` (createOrUpdate)
    - [`delete`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/networkcloud/resource-manager/Microsoft.NetworkCloud/NetworkCloud/racks/Rack.tsp#L67) — `DELETE` (delete)
    - [`get`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/networkcloud/resource-manager/Microsoft.NetworkCloud/NetworkCloud/racks/Rack.tsp#L33) — `GET` (read)
    - [`listByResourceGroup`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/networkcloud/resource-manager/Microsoft.NetworkCloud/NetworkCloud/racks/Rack.tsp#L81) — `GET` (list)
    - [`listBySubscription`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/networkcloud/resource-manager/Microsoft.NetworkCloud/NetworkCloud/racks/Rack.tsp#L93) — `GET` (list)
    - [`update`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/networkcloud/resource-manager/Microsoft.NetworkCloud/NetworkCloud/racks/Rack.tsp#L50) — `PATCH` (update)

### LRO-076E28220E98F839

**Operation:** [`Microsoft.NetworkCloud.StorageAppliances.delete`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/networkcloud/resource-manager/Microsoft.NetworkCloud/NetworkCloud/storageappliances/StorageAppliance.tsp#L73)<br>
**Location:** [`specification/networkcloud/resource-manager/Microsoft.NetworkCloud/NetworkCloud/storageappliances/StorageAppliance.tsp:73:3`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/networkcloud/resource-manager/Microsoft.NetworkCloud/NetworkCloud/storageappliances/StorageAppliance.tsp#L73)<br>
**HTTP:** `DELETE /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.NetworkCloud/storageAppliances/{storageApplianceName}`<br>
**Diagnostic (warning, mismatchedDeleteOperation):** The final result type of operation delete does not match the resource type. Please use standard Async templates or set the FinalResult type in the 202 response to void.<br>
**Correlation:** `matched`<br>
**Recommendation (align-lro-final-result):** Preserve the HTTP response contract and existing polling headers. Set the final result to `void` in the 202 LRO response metadata, preferably through the standard async template. For an existing location-header override, use `ArmLroLocationHeader<FinalResult = void>` within the existing `LroHeaders` expression; retain other header intersections. For a low-level response, configure the corresponding accepted/created response header metadata instead of adding an unsupported template argument. Confirm this matches the service's final polling payload, compare emitted OpenAPI and generated SDK poller results, and recompile. This is a suggested, not applied or service-validated, fix.

**Evidence:**

- Resolved LRO final result: `Microsoft.NetworkCloud.OperationStatusResult`.
- HTTP responses: `202: void`, `204: void`, `*: Azure.ResourceManager.CommonTypes.ErrorResponse`.
- Rule-expected result: `void`.

**Authored declaration:**

```tsp
/**
   * Delete the provided storage appliance. All customer initiated requests will be rejected as the life cycle of this resource is managed by the system.
   */
  delete is ArmResourceDeleteWithoutOkAsync<
    StorageAppliance,
    Parameters = {
      ...IfMatchParameter;
      ...IfNoneMatchParameter;
    },
    Response =
      | ArmDeleteAcceptedLroResponse<LroHeaders = ArmLroLocationHeader<FinalResult = OperationStatusResult>>
      | ArmDeletedNoContentResponse
  >
```

**Correlated resource records and operations:**

- [`Microsoft.NetworkCloud/storageAppliances`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/networkcloud/resource-manager/Microsoft.NetworkCloud/NetworkCloud/storageappliances/StorageAppliance.tsp#L21)
  - Scope: resource group scope
  - Resource instance path: `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.NetworkCloud/storageAppliances/{storageApplianceName}`
  - Operations:
    - [`createOrUpdate`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/networkcloud/resource-manager/Microsoft.NetworkCloud/NetworkCloud/storageappliances/StorageAppliance.tsp#L41) — `PUT` (createOrUpdate)
    - [`delete`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/networkcloud/resource-manager/Microsoft.NetworkCloud/NetworkCloud/storageappliances/StorageAppliance.tsp#L70) — `DELETE` (delete)
    - [`disableRemoteVendorManagement`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/networkcloud/resource-manager/Microsoft.NetworkCloud/NetworkCloud/storageappliances/StorageAppliance.tsp#L108) — `POST` (action)
    - [`enableRemoteVendorManagement`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/networkcloud/resource-manager/Microsoft.NetworkCloud/NetworkCloud/storageappliances/StorageAppliance.tsp#L117) — `POST` (action)
    - [`get`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/networkcloud/resource-manager/Microsoft.NetworkCloud/NetworkCloud/storageappliances/StorageAppliance.tsp#L36) — `GET` (read)
    - [`listByResourceGroup`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/networkcloud/resource-manager/Microsoft.NetworkCloud/NetworkCloud/storageappliances/StorageAppliance.tsp#L84) — `GET` (list)
    - [`listBySubscription`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/networkcloud/resource-manager/Microsoft.NetworkCloud/NetworkCloud/storageappliances/StorageAppliance.tsp#L96) — `GET` (list)
    - [`runReadCommands`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/networkcloud/resource-manager/Microsoft.NetworkCloud/NetworkCloud/storageappliances/StorageAppliance.tsp#L127) — `POST` (action)
    - [`update`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/networkcloud/resource-manager/Microsoft.NetworkCloud/NetworkCloud/storageappliances/StorageAppliance.tsp#L53) — `PATCH` (update)

### LRO-B98711BFEEEB0011

**Operation:** [`Microsoft.NetworkCloud.Consoles.delete`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/networkcloud/resource-manager/Microsoft.NetworkCloud/NetworkCloud/virtualmachines/Console.tsp#L76)<br>
**Location:** [`specification/networkcloud/resource-manager/Microsoft.NetworkCloud/NetworkCloud/virtualmachines/Console.tsp:76:3`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/networkcloud/resource-manager/Microsoft.NetworkCloud/NetworkCloud/virtualmachines/Console.tsp#L76)<br>
**HTTP:** `DELETE /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.NetworkCloud/virtualMachines/{virtualMachineName}/consoles/{consoleName}`<br>
**Diagnostic (warning, mismatchedDeleteOperation):** The final result type of operation delete does not match the resource type. Please use standard Async templates or set the FinalResult type in the 202 response to void.<br>
**Correlation:** `matched`<br>
**Recommendation (align-lro-final-result):** Preserve the HTTP response contract and existing polling headers. Set the final result to `void` in the 202 LRO response metadata, preferably through the standard async template. For an existing location-header override, use `ArmLroLocationHeader<FinalResult = void>` within the existing `LroHeaders` expression; retain other header intersections. For a low-level response, configure the corresponding accepted/created response header metadata instead of adding an unsupported template argument. Confirm this matches the service's final polling payload, compare emitted OpenAPI and generated SDK poller results, and recompile. This is a suggested, not applied or service-validated, fix.

**Evidence:**

- Resolved LRO final result: `Microsoft.NetworkCloud.OperationStatusResult`.
- HTTP responses: `202: void`, `204: void`, `*: Azure.ResourceManager.CommonTypes.ErrorResponse`.
- Rule-expected result: `void`.

**Authored declaration:**

```tsp
/**
   * Delete the provided virtual machine console.
   */
  delete is ArmResourceDeleteWithoutOkAsync<
    Console,
    Parameters = {
      ...IfMatchParameter;
      ...IfNoneMatchParameter;
    },
    Response =
      | ArmDeleteAcceptedLroResponse<LroHeaders = ArmLroLocationHeader<FinalResult = OperationStatusResult>>
      | ArmDeletedNoContentResponse
  >
```

**Correlated resource records and operations:**

- [`Microsoft.NetworkCloud/virtualMachines/consoles`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/networkcloud/resource-manager/Microsoft.NetworkCloud/NetworkCloud/virtualmachines/Console.tsp#L23)
  - Scope: resource group scope
  - Resource instance path: `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.NetworkCloud/virtualMachines/{virtualMachineName}/consoles/{consoleName}`
  - Operations:
    - [`createOrUpdate`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/networkcloud/resource-manager/Microsoft.NetworkCloud/NetworkCloud/virtualmachines/Console.tsp#L44) — `PUT` (createOrUpdate)
    - [`delete`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/networkcloud/resource-manager/Microsoft.NetworkCloud/NetworkCloud/virtualmachines/Console.tsp#L73) — `DELETE` (delete)
    - [`get`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/networkcloud/resource-manager/Microsoft.NetworkCloud/NetworkCloud/virtualmachines/Console.tsp#L39) — `GET` (read)
    - [`listByVirtualMachine`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/networkcloud/resource-manager/Microsoft.NetworkCloud/NetworkCloud/virtualmachines/Console.tsp#L87) — `GET` (list)
    - [`update`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/networkcloud/resource-manager/Microsoft.NetworkCloud/NetworkCloud/virtualmachines/Console.tsp#L56) — `PATCH` (update)

### LRO-DA699FB3D6A0CAE4

**Operation:** [`Microsoft.NetworkCloud.VirtualMachines.delete`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/networkcloud/resource-manager/Microsoft.NetworkCloud/NetworkCloud/virtualmachines/VirtualMachine.tsp#L74)<br>
**Location:** [`specification/networkcloud/resource-manager/Microsoft.NetworkCloud/NetworkCloud/virtualmachines/VirtualMachine.tsp:74:3`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/networkcloud/resource-manager/Microsoft.NetworkCloud/NetworkCloud/virtualmachines/VirtualMachine.tsp#L74)<br>
**HTTP:** `DELETE /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.NetworkCloud/virtualMachines/{virtualMachineName}`<br>
**Diagnostic (warning, mismatchedDeleteOperation):** The final result type of operation delete does not match the resource type. Please use standard Async templates or set the FinalResult type in the 202 response to void.<br>
**Correlation:** `matched`<br>
**Recommendation (align-lro-final-result):** Preserve the HTTP response contract and existing polling headers. Set the final result to `void` in the 202 LRO response metadata, preferably through the standard async template. For an existing location-header override, use `ArmLroLocationHeader<FinalResult = void>` within the existing `LroHeaders` expression; retain other header intersections. For a low-level response, configure the corresponding accepted/created response header metadata instead of adding an unsupported template argument. Confirm this matches the service's final polling payload, compare emitted OpenAPI and generated SDK poller results, and recompile. This is a suggested, not applied or service-validated, fix.

**Evidence:**

- Resolved LRO final result: `Microsoft.NetworkCloud.OperationStatusResult`.
- HTTP responses: `202: void`, `204: void`, `*: Azure.ResourceManager.CommonTypes.ErrorResponse`.
- Rule-expected result: `void`.

**Authored declaration:**

```tsp
/**
   * Delete the provided virtual machine.
   */
  delete is ArmResourceDeleteWithoutOkAsync<
    VirtualMachine,
    Parameters = {
      ...IfMatchParameter;
      ...IfNoneMatchParameter;
    },
    Response =
      | ArmDeleteAcceptedLroResponse<LroHeaders = ArmLroLocationHeader<FinalResult = OperationStatusResult>>
      | ArmDeletedNoContentResponse
  >
```

**Correlated resource records and operations:**

- [`Microsoft.NetworkCloud/virtualMachines`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/networkcloud/resource-manager/Microsoft.NetworkCloud/NetworkCloud/virtualmachines/VirtualMachine.tsp#L21)
  - Scope: resource group scope
  - Resource instance path: `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.NetworkCloud/virtualMachines/{virtualMachineName}`
  - Operations:
    - [`assignRelay`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/networkcloud/resource-manager/Microsoft.NetworkCloud/NetworkCloud/virtualmachines/VirtualMachine.tsp#L109) — `POST` (action)
    - [`createOrUpdate`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/networkcloud/resource-manager/Microsoft.NetworkCloud/NetworkCloud/virtualmachines/VirtualMachine.tsp#L42) — `PUT` (createOrUpdate)
    - [`delete`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/networkcloud/resource-manager/Microsoft.NetworkCloud/NetworkCloud/virtualmachines/VirtualMachine.tsp#L71) — `DELETE` (delete)
    - [`get`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/networkcloud/resource-manager/Microsoft.NetworkCloud/NetworkCloud/virtualmachines/VirtualMachine.tsp#L37) — `GET` (read)
    - [`listByResourceGroup`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/networkcloud/resource-manager/Microsoft.NetworkCloud/NetworkCloud/virtualmachines/VirtualMachine.tsp#L85) — `GET` (list)
    - [`listBySubscription`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/networkcloud/resource-manager/Microsoft.NetworkCloud/NetworkCloud/virtualmachines/VirtualMachine.tsp#L97) — `GET` (list)
    - [`powerOff`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/networkcloud/resource-manager/Microsoft.NetworkCloud/NetworkCloud/virtualmachines/VirtualMachine.tsp#L119) — `POST` (action)
    - [`reimage`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/networkcloud/resource-manager/Microsoft.NetworkCloud/NetworkCloud/virtualmachines/VirtualMachine.tsp#L129) — `POST` (action)
    - [`restart`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/networkcloud/resource-manager/Microsoft.NetworkCloud/NetworkCloud/virtualmachines/VirtualMachine.tsp#L134) — `POST` (action)
    - [`start`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/networkcloud/resource-manager/Microsoft.NetworkCloud/NetworkCloud/virtualmachines/VirtualMachine.tsp#L139) — `POST` (action)
    - [`update`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/networkcloud/resource-manager/Microsoft.NetworkCloud/NetworkCloud/virtualmachines/VirtualMachine.tsp#L54) — `PATCH` (update)

### LRO-A18A966B6F2A90D9

**Operation:** [`Microsoft.NetworkCloud.Volumes.delete`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/networkcloud/resource-manager/Microsoft.NetworkCloud/NetworkCloud/volumes/Volume.tsp#L67)<br>
**Location:** [`specification/networkcloud/resource-manager/Microsoft.NetworkCloud/NetworkCloud/volumes/Volume.tsp:67:3`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/networkcloud/resource-manager/Microsoft.NetworkCloud/NetworkCloud/volumes/Volume.tsp#L67)<br>
**HTTP:** `DELETE /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.NetworkCloud/volumes/{volumeName}`<br>
**Diagnostic (warning, mismatchedDeleteOperation):** The final result type of operation delete does not match the resource type. Please use standard Async templates or set the FinalResult type in the 202 response to void.<br>
**Correlation:** `matched`<br>
**Recommendation (align-lro-final-result):** Preserve the HTTP response contract and existing polling headers. Set the final result to `void` in the 202 LRO response metadata, preferably through the standard async template. For an existing location-header override, use `ArmLroLocationHeader<FinalResult = void>` within the existing `LroHeaders` expression; retain other header intersections. For a low-level response, configure the corresponding accepted/created response header metadata instead of adding an unsupported template argument. Confirm this matches the service's final polling payload, compare emitted OpenAPI and generated SDK poller results, and recompile. This is a suggested, not applied or service-validated, fix.

**Evidence:**

- Resolved LRO final result: `Microsoft.NetworkCloud.OperationStatusResult`.
- HTTP responses: `202: void`, `204: void`, `*: Azure.ResourceManager.CommonTypes.ErrorResponse`.
- Rule-expected result: `void`.

**Authored declaration:**

```tsp
/**
   * Delete the provided volume.
   */
  delete is ArmResourceDeleteWithoutOkAsync<
    Volume,
    Parameters = {
      ...IfMatchParameter;
      ...IfNoneMatchParameter;
    },
    Response =
      | ArmDeleteAcceptedLroResponse<LroHeaders = ArmLroLocationHeader<FinalResult = OperationStatusResult>>
      | ArmDeletedNoContentResponse
  >
```

**Correlated resource records and operations:**

- [`Microsoft.NetworkCloud/volumes`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/networkcloud/resource-manager/Microsoft.NetworkCloud/NetworkCloud/volumes/Volume.tsp#L21)
  - Scope: resource group scope
  - Resource instance path: `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.NetworkCloud/volumes/{volumeName}`
  - Operations:
    - [`createOrUpdate`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/networkcloud/resource-manager/Microsoft.NetworkCloud/NetworkCloud/volumes/Volume.tsp#L38) — `PUT` (createOrUpdate)
    - [`delete`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/networkcloud/resource-manager/Microsoft.NetworkCloud/NetworkCloud/volumes/Volume.tsp#L64) — `DELETE` (delete)
    - [`get`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/networkcloud/resource-manager/Microsoft.NetworkCloud/NetworkCloud/volumes/Volume.tsp#L33) — `GET` (read)
    - [`listByResourceGroup`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/networkcloud/resource-manager/Microsoft.NetworkCloud/NetworkCloud/volumes/Volume.tsp#L78) — `GET` (list)
    - [`listBySubscription`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/networkcloud/resource-manager/Microsoft.NetworkCloud/NetworkCloud/volumes/Volume.tsp#L90) — `GET` (list)
    - [`update`](https://github.com/Azure/azure-rest-api-specs/blob/cdd63e29d74ae5f887e0fa430dcd7cd6481bd9f5/specification/networkcloud/resource-manager/Microsoft.NetworkCloud/NetworkCloud/volumes/Volume.tsp#L50) — `PATCH` (update)
