# arm-resource-action-attachment details

- Spec: `specification/network/resource-manager/Microsoft.Network/Network`
- Source commit: `7efda05c149aa3e70039cc4550335f58c321e763`
- Status: `succeeded-findings`
- Rule: `@azure-tools/typespec-azure-resource-manager/arm-resource-action-attachment`
- Operation correlation: `semantic-operation-identity`
- [Aggregate report](../../../../../../documentation/typespec-arm-resource-data/Report_20261214_action_attachment/README.md)
- [Machine-readable diagnostics](diagnostics.json)

## Findings

### ARAA-50B24F68C6931E20

**Operation:** [`Microsoft.Network.NetworkWatchers.stop`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L443)  
**Location:** [`specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp:443:3`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L443)  
**HTTP:** `POST /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/networkWatchers/{networkWatcherName}/packetCaptures/{packetCaptureName}/stop`  
**Diagnostic (warning, ancestor-resource-action):** The action should be attached to the appropriate resource. The operation path contains the resource segment 'packetCaptures/{packetCaptureName}' beyond the instance path of resource 'NetworkWatcher'. Correct the path, or attach the action operation to the appropriate resource, creating intermediate resources if necessary.  
**Correlation:** `matched`  
**Recommendation (reattach-resource-action):** The action should be attached to the appropriate resource, using the last child type/{name} segment `packetCaptures/{packetCaptureName}` in the operation path. If the route is correct, attach the action to that child resource and register intermediate resources if necessary; if the extra segments are accidental, correct the route instead. Preserve the intended wire contract. The suggested remediation has not been validated.

**Bicep parity:** Not a Bicep [“Action attached to an ancestor resource (extra resource segments in the route)”](https://github.com/markcowl/azure-rest-api-specs/blob/ca201401d16ab59a0049b49d113d2b6930abe6e6/Report_20261208_arm-bicep-parity/poro-gaps.md#registered-ancestor) candidate — Bicep issue exists, but the Bicep report attributes it to another root cause.

- The Bicep report has an issue for this operation (`function.missing` on `Microsoft.Network/networkWatchers/packetCaptures`: Bicep function `stop` on `Microsoft.Network/networkWatchers/packetCaptures`: the POST exists in TypeSpec but is an action on `Microsoft.Network/networkWatchers`.). It is not an ancestor-action candidate because the Bicep report attributes the root cause to the child resource's 4 other operation(s) under “ARM operation decorator does not match the HTTP verb” (`PUT …/Microsoft.Network/networkWatchers/{networkWatcherName}/packetCaptures/{packetCaptureName}`, `GET …/Microsoft.Network/networkWatchers/{networkWatcherName}/packetCaptures/{packetCaptureName}`, `DELETE …/Microsoft.Network/networkWatchers/{networkWatcherName}/packetCaptures/{packetCaptureName}`, `GET …/Microsoft.Network/networkWatchers/{networkWatcherName}/packetCaptures`); registering that child resource and attaching this action to it resolves both.
- [Bicep spec issues](https://github.com/markcowl/azure-rest-api-specs/blob/ca201401d16ab59a0049b49d113d2b6930abe6e6/Report_20261208_arm-bicep-parity/specs/network__resource-manager__Microsoft.Network__Network.md)

**Evidence:**

- The semantic operation resolves to `POST /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/networkWatchers/{networkWatcherName}/packetCaptures/{packetCaptureName}/stop`.
- The diagnostic names the referenced model `NetworkWatcher`.
- 1 resolved resource record(s) contain the exact semantic operation.
- Current registered owner(s): `Microsoft.Network/networkWatchers` at `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/networkWatchers/{networkWatcherName}`.

**Correlated resource records and operations:**

- [`Microsoft.Network/networkWatchers`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.models.tsp#L13)
  - Scope: resource group scope
  - Resource instance path: `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/networkWatchers/{networkWatcherName}`
  - Operations:
    - [`checkConnectivity`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L302) — `POST` (action)
    - [`connectionAnalyzersCreate`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L493) — `PUT` (action)
    - [`connectionAnalyzersDelete`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L531) — `DELETE` (action)
    - [`connectionAnalyzersGet`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L516) — `GET` (action)
    - [`connectionAnalyzersQuery`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L582) — `POST` (action)
    - [`connectionAnalyzersUpdateTags`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L547) — `PATCH` (action)
    - [`create`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L386) — `PUT` (action)
    - [`createOrUpdate`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L77) — `PUT` (createOrUpdate)
    - [`delete`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L101) — `DELETE` (delete)
    - [`get`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L69) — `GET` (read)
    - [`getAzureReachabilityReport`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L323) — `POST` (action)
    - [`getFlowLogStatus`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L280) — `POST` (action)
    - [`getNetworkConfigurationDiagnostic`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L365) — `POST` (action)
    - [`getNextHop`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L173) — `POST` (action)
    - [`getStatus`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L456) — `POST` (action)
    - [`getTopology`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L137) — `POST` (action)
    - [`getTroubleshooting`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L216) — `POST` (action)
    - [`getTroubleshootingResult`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L237) — `POST` (action)
    - [`getVMSecurityRules`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L194) — `POST` (action)
    - [`list`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L112) — `GET` (list)
    - [`listAll`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L124) — `GET` (list)
    - [`listAvailableProviders`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L344) — `POST` (action)
    - [`packetCapturesDelete`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L421) — `DELETE` (action)
    - [`packetCapturesGet`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L407) — `GET` (action)
    - [`packetCapturesList`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L478) — `GET` (action)
    - [`setFlowLogConfiguration`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L258) — `POST` (action)
    - [`stop`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L436) — `POST` (action)
    - [`updateTags`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L88) — `PATCH` (update)
    - [`verifyIPFlow`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L151) — `POST` (action)

### ARAA-F6375CF62A0B039D

**Operation:** [`Microsoft.Network.NetworkWatchers.getStatus`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L464)  
**Location:** [`specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp:464:3`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L464)  
**HTTP:** `POST /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/networkWatchers/{networkWatcherName}/packetCaptures/{packetCaptureName}/queryStatus`  
**Diagnostic (warning, ancestor-resource-action):** The action should be attached to the appropriate resource. The operation path contains the resource segment 'packetCaptures/{packetCaptureName}' beyond the instance path of resource 'NetworkWatcher'. Correct the path, or attach the action operation to the appropriate resource, creating intermediate resources if necessary.  
**Correlation:** `matched`  
**Recommendation (reattach-resource-action):** The action should be attached to the appropriate resource, using the last child type/{name} segment `packetCaptures/{packetCaptureName}` in the operation path. If the route is correct, attach the action to that child resource and register intermediate resources if necessary; if the extra segments are accidental, correct the route instead. Preserve the intended wire contract. The suggested remediation has not been validated.

**Bicep parity:** Not a Bicep [“Action attached to an ancestor resource (extra resource segments in the route)”](https://github.com/markcowl/azure-rest-api-specs/blob/ca201401d16ab59a0049b49d113d2b6930abe6e6/Report_20261208_arm-bicep-parity/poro-gaps.md#registered-ancestor) candidate — Bicep issue exists, but the Bicep report attributes it to another root cause.

- The Bicep report has an issue for this operation (`function.missing` on `Microsoft.Network/networkWatchers/packetCaptures`: Bicep function `queryStatus` on `Microsoft.Network/networkWatchers/packetCaptures`: the POST exists in TypeSpec but is an action on `Microsoft.Network/networkWatchers`.). It is not an ancestor-action candidate because the Bicep report attributes the root cause to the child resource's 4 other operation(s) under “ARM operation decorator does not match the HTTP verb” (`PUT …/Microsoft.Network/networkWatchers/{networkWatcherName}/packetCaptures/{packetCaptureName}`, `GET …/Microsoft.Network/networkWatchers/{networkWatcherName}/packetCaptures/{packetCaptureName}`, `DELETE …/Microsoft.Network/networkWatchers/{networkWatcherName}/packetCaptures/{packetCaptureName}`, `GET …/Microsoft.Network/networkWatchers/{networkWatcherName}/packetCaptures`); registering that child resource and attaching this action to it resolves both.
- [Bicep spec issues](https://github.com/markcowl/azure-rest-api-specs/blob/ca201401d16ab59a0049b49d113d2b6930abe6e6/Report_20261208_arm-bicep-parity/specs/network__resource-manager__Microsoft.Network__Network.md)

**Evidence:**

- The semantic operation resolves to `POST /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/networkWatchers/{networkWatcherName}/packetCaptures/{packetCaptureName}/queryStatus`.
- The diagnostic names the referenced model `NetworkWatcher`.
- 1 resolved resource record(s) contain the exact semantic operation.
- Current registered owner(s): `Microsoft.Network/networkWatchers` at `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/networkWatchers/{networkWatcherName}`.

**Correlated resource records and operations:**

- [`Microsoft.Network/networkWatchers`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.models.tsp#L13)
  - Scope: resource group scope
  - Resource instance path: `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/networkWatchers/{networkWatcherName}`
  - Operations:
    - [`checkConnectivity`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L302) — `POST` (action)
    - [`connectionAnalyzersCreate`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L493) — `PUT` (action)
    - [`connectionAnalyzersDelete`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L531) — `DELETE` (action)
    - [`connectionAnalyzersGet`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L516) — `GET` (action)
    - [`connectionAnalyzersQuery`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L582) — `POST` (action)
    - [`connectionAnalyzersUpdateTags`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L547) — `PATCH` (action)
    - [`create`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L386) — `PUT` (action)
    - [`createOrUpdate`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L77) — `PUT` (createOrUpdate)
    - [`delete`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L101) — `DELETE` (delete)
    - [`get`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L69) — `GET` (read)
    - [`getAzureReachabilityReport`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L323) — `POST` (action)
    - [`getFlowLogStatus`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L280) — `POST` (action)
    - [`getNetworkConfigurationDiagnostic`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L365) — `POST` (action)
    - [`getNextHop`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L173) — `POST` (action)
    - [`getStatus`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L456) — `POST` (action)
    - [`getTopology`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L137) — `POST` (action)
    - [`getTroubleshooting`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L216) — `POST` (action)
    - [`getTroubleshootingResult`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L237) — `POST` (action)
    - [`getVMSecurityRules`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L194) — `POST` (action)
    - [`list`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L112) — `GET` (list)
    - [`listAll`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L124) — `GET` (list)
    - [`listAvailableProviders`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L344) — `POST` (action)
    - [`packetCapturesDelete`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L421) — `DELETE` (action)
    - [`packetCapturesGet`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L407) — `GET` (action)
    - [`packetCapturesList`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L478) — `GET` (action)
    - [`setFlowLogConfiguration`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L258) — `POST` (action)
    - [`stop`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L436) — `POST` (action)
    - [`updateTags`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L88) — `PATCH` (update)
    - [`verifyIPFlow`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L151) — `POST` (action)

### ARAA-DBB50ADEC91B2346

**Operation:** [`Microsoft.Network.NetworkWatchers.connectionAnalyzersQuery`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L591)  
**Location:** [`specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp:591:3`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L591)  
**HTTP:** `POST /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/networkWatchers/{networkWatcherName}/connectionAnalyzers/{connectionAnalyzerName}/query`  
**Diagnostic (warning, ancestor-resource-action):** The action should be attached to the appropriate resource. The operation path contains the resource segment 'connectionAnalyzers/{connectionAnalyzerName}' beyond the instance path of resource 'NetworkWatcher'. Correct the path, or attach the action operation to the appropriate resource, creating intermediate resources if necessary.  
**Correlation:** `matched`  
**Recommendation (reattach-resource-action):** The action should be attached to the appropriate resource, using the last child type/{name} segment `connectionAnalyzers/{connectionAnalyzerName}` in the operation path. If the route is correct, attach the action to that child resource and register intermediate resources if necessary; if the extra segments are accidental, correct the route instead. Preserve the intended wire contract. The suggested remediation has not been validated.

**Bicep parity:** Not a Bicep [“Action attached to an ancestor resource (extra resource segments in the route)”](https://github.com/markcowl/azure-rest-api-specs/blob/ca201401d16ab59a0049b49d113d2b6930abe6e6/Report_20261208_arm-bicep-parity/poro-gaps.md#registered-ancestor) candidate — Bicep issue exists, but the Bicep report attributes it to another root cause.

- The Bicep report has an issue for this operation (`function.missing` on `Microsoft.Network/networkWatchers/connectionAnalyzers`: Bicep function `query` on `Microsoft.Network/networkWatchers/connectionAnalyzers`: the POST exists in TypeSpec but is an action on `Microsoft.Network/networkWatchers`.). It is not an ancestor-action candidate because the Bicep report attributes the root cause to the child resource's 4 other operation(s) under “ARM operation decorator does not match the HTTP verb” (`PUT …/Microsoft.Network/networkWatchers/{networkWatcherName}/connectionAnalyzers/{connectionAnalyzerName}`, `GET …/Microsoft.Network/networkWatchers/{networkWatcherName}/connectionAnalyzers/{connectionAnalyzerName}`, `DELETE …/Microsoft.Network/networkWatchers/{networkWatcherName}/connectionAnalyzers/{connectionAnalyzerName}`, `PATCH …/Microsoft.Network/networkWatchers/{networkWatcherName}/connectionAnalyzers/{connectionAnalyzerName}`); registering that child resource and attaching this action to it resolves both.
- [Bicep spec issues](https://github.com/markcowl/azure-rest-api-specs/blob/ca201401d16ab59a0049b49d113d2b6930abe6e6/Report_20261208_arm-bicep-parity/specs/network__resource-manager__Microsoft.Network__Network.md)

**Evidence:**

- The semantic operation resolves to `POST /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/networkWatchers/{networkWatcherName}/connectionAnalyzers/{connectionAnalyzerName}/query`.
- The diagnostic names the referenced model `NetworkWatcher`.
- 1 resolved resource record(s) contain the exact semantic operation.
- Current registered owner(s): `Microsoft.Network/networkWatchers` at `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/networkWatchers/{networkWatcherName}`.

**Correlated resource records and operations:**

- [`Microsoft.Network/networkWatchers`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.models.tsp#L13)
  - Scope: resource group scope
  - Resource instance path: `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/networkWatchers/{networkWatcherName}`
  - Operations:
    - [`checkConnectivity`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L302) — `POST` (action)
    - [`connectionAnalyzersCreate`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L493) — `PUT` (action)
    - [`connectionAnalyzersDelete`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L531) — `DELETE` (action)
    - [`connectionAnalyzersGet`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L516) — `GET` (action)
    - [`connectionAnalyzersQuery`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L582) — `POST` (action)
    - [`connectionAnalyzersUpdateTags`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L547) — `PATCH` (action)
    - [`create`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L386) — `PUT` (action)
    - [`createOrUpdate`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L77) — `PUT` (createOrUpdate)
    - [`delete`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L101) — `DELETE` (delete)
    - [`get`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L69) — `GET` (read)
    - [`getAzureReachabilityReport`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L323) — `POST` (action)
    - [`getFlowLogStatus`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L280) — `POST` (action)
    - [`getNetworkConfigurationDiagnostic`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L365) — `POST` (action)
    - [`getNextHop`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L173) — `POST` (action)
    - [`getStatus`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L456) — `POST` (action)
    - [`getTopology`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L137) — `POST` (action)
    - [`getTroubleshooting`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L216) — `POST` (action)
    - [`getTroubleshootingResult`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L237) — `POST` (action)
    - [`getVMSecurityRules`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L194) — `POST` (action)
    - [`list`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L112) — `GET` (list)
    - [`listAll`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L124) — `GET` (list)
    - [`listAvailableProviders`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L344) — `POST` (action)
    - [`packetCapturesDelete`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L421) — `DELETE` (action)
    - [`packetCapturesGet`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L407) — `GET` (action)
    - [`packetCapturesList`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L478) — `GET` (action)
    - [`setFlowLogConfiguration`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L258) — `POST` (action)
    - [`stop`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L436) — `POST` (action)
    - [`updateTags`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L88) — `PATCH` (update)
    - [`verifyIPFlow`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L151) — `POST` (action)

### ARAA-56EFBB650DE0555F

**Operation:** [`Microsoft.Network.VpnGateways.vpnConnectionsStartPacketCapture`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/network/resource-manager/Microsoft.Network/Network/VpnGateway.tsp#L276)  
**Location:** [`specification/network/resource-manager/Microsoft.Network/Network/VpnGateway.tsp:276:3`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/network/resource-manager/Microsoft.Network/Network/VpnGateway.tsp#L276)  
**HTTP:** `POST /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/vpnGateways/{gatewayName}/vpnConnections/{vpnConnectionName}/startpacketcapture`  
**Diagnostic (warning, ancestor-resource-action):** The action should be attached to the appropriate resource. The operation path contains the resource segment 'vpnConnections/{vpnConnectionName}' beyond the instance path of resource 'VpnGateway'. Correct the path, or attach the action operation to the appropriate resource, creating intermediate resources if necessary.  
**Correlation:** `matched`  
**Recommendation (reattach-resource-action):** The action should be attached to the appropriate resource, using the last child type/{name} segment `vpnConnections/{vpnConnectionName}` in the operation path. If the route is correct, attach the action to that child resource and register intermediate resources if necessary; if the extra segments are accidental, correct the route instead. Preserve the intended wire contract. The suggested remediation has not been validated.

**Bicep parity:** Not a Bicep [“Action attached to an ancestor resource (extra resource segments in the route)”](https://github.com/markcowl/azure-rest-api-specs/blob/ca201401d16ab59a0049b49d113d2b6930abe6e6/Report_20261208_arm-bicep-parity/poro-gaps.md#registered-ancestor) candidate — Bicep issue exists, but the Bicep report attributes it to another root cause.

- The Bicep report has an issue for this operation (`function.missing` on `Microsoft.Network/vpnGateways/vpnConnections`: Bicep function `startpacketcapture` on `Microsoft.Network/vpnGateways/vpnConnections`: the POST exists in TypeSpec but is an action on `Microsoft.Network/vpnGateways`.). It is not an ancestor-action candidate because the Bicep report attributes the root cause to the child resource's 4 other operation(s) under “ARM operation decorator does not match the HTTP verb” (`GET …/Microsoft.Network/vpnGateways/{gatewayName}/vpnConnections/{connectionName}`, `PUT …/Microsoft.Network/vpnGateways/{gatewayName}/vpnConnections/{connectionName}`, `DELETE …/Microsoft.Network/vpnGateways/{gatewayName}/vpnConnections/{connectionName}`, `GET …/Microsoft.Network/vpnGateways/{gatewayName}/vpnConnections`); registering that child resource and attaching this action to it resolves both.
- [Bicep spec issues](https://github.com/markcowl/azure-rest-api-specs/blob/ca201401d16ab59a0049b49d113d2b6930abe6e6/Report_20261208_arm-bicep-parity/specs/network__resource-manager__Microsoft.Network__Network.md)

**Evidence:**

- The semantic operation resolves to `POST /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/vpnGateways/{gatewayName}/vpnConnections/{vpnConnectionName}/startpacketcapture`.
- The diagnostic names the referenced model `VpnGateway`.
- 1 resolved resource record(s) contain the exact semantic operation.
- Current registered owner(s): `Microsoft.Network/vpnGateways` at `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/vpnGateways/{gatewayName}`.

**Correlated resource records and operations:**

- [`Microsoft.Network/vpnGateways`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/network/resource-manager/Microsoft.Network/Network/VpnGateway.tsp#L14)
  - Scope: resource group scope
  - Resource instance path: `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/vpnGateways/{gatewayName}`
  - Operations:
    - [`createOrUpdate`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/network/resource-manager/Microsoft.Network/Network/VpnGateway.tsp#L91) — `PUT` (createOrUpdate)
    - [`delete`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/network/resource-manager/Microsoft.Network/Network/VpnGateway.tsp#L117) — `DELETE` (delete)
    - [`get`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/network/resource-manager/Microsoft.Network/Network/VpnGateway.tsp#L84) — `GET` (read)
    - [`list`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/network/resource-manager/Microsoft.Network/Network/VpnGateway.tsp#L143) — `GET` (list)
    - [`listByResourceGroup`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/network/resource-manager/Microsoft.Network/Network/VpnGateway.tsp#L132) — `GET` (list)
    - [`listByVpnGateway`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/network/resource-manager/Microsoft.Network/Network/VpnGateway.tsp#L306) — `GET` (action)
    - [`reset`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/network/resource-manager/Microsoft.Network/Network/VpnGateway.tsp#L155) — `POST` (action)
    - [`startPacketCapture`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/network/resource-manager/Microsoft.Network/Network/VpnGateway.tsp#L177) — `POST` (action)
    - [`stopPacketCapture`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/network/resource-manager/Microsoft.Network/Network/VpnGateway.tsp#L196) — `POST` (action)
    - [`updateTags`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/network/resource-manager/Microsoft.Network/Network/VpnGateway.tsp#L101) — `PATCH` (update)
    - [`vpnConnectionsCreateOrUpdate`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/network/resource-manager/Microsoft.Network/Network/VpnGateway.tsp#L228) — `PUT` (action)
    - [`vpnConnectionsDelete`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/network/resource-manager/Microsoft.Network/Network/VpnGateway.tsp#L250) — `DELETE` (action)
    - [`vpnConnectionsGet`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/network/resource-manager/Microsoft.Network/Network/VpnGateway.tsp#L215) — `GET` (action)
    - [`vpnConnectionsStartPacketCapture`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/network/resource-manager/Microsoft.Network/Network/VpnGateway.tsp#L270) — `POST` (action)
    - [`vpnConnectionsStopPacketCapture`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/network/resource-manager/Microsoft.Network/Network/VpnGateway.tsp#L288) — `POST` (action)

### ARAA-19FCF1D589CAAADA

**Operation:** [`Microsoft.Network.VpnGateways.vpnConnectionsStopPacketCapture`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/network/resource-manager/Microsoft.Network/Network/VpnGateway.tsp#L294)  
**Location:** [`specification/network/resource-manager/Microsoft.Network/Network/VpnGateway.tsp:294:3`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/network/resource-manager/Microsoft.Network/Network/VpnGateway.tsp#L294)  
**HTTP:** `POST /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/vpnGateways/{gatewayName}/vpnConnections/{vpnConnectionName}/stoppacketcapture`  
**Diagnostic (warning, ancestor-resource-action):** The action should be attached to the appropriate resource. The operation path contains the resource segment 'vpnConnections/{vpnConnectionName}' beyond the instance path of resource 'VpnGateway'. Correct the path, or attach the action operation to the appropriate resource, creating intermediate resources if necessary.  
**Correlation:** `matched`  
**Recommendation (reattach-resource-action):** The action should be attached to the appropriate resource, using the last child type/{name} segment `vpnConnections/{vpnConnectionName}` in the operation path. If the route is correct, attach the action to that child resource and register intermediate resources if necessary; if the extra segments are accidental, correct the route instead. Preserve the intended wire contract. The suggested remediation has not been validated.

**Bicep parity:** Not a Bicep [“Action attached to an ancestor resource (extra resource segments in the route)”](https://github.com/markcowl/azure-rest-api-specs/blob/ca201401d16ab59a0049b49d113d2b6930abe6e6/Report_20261208_arm-bicep-parity/poro-gaps.md#registered-ancestor) candidate — Bicep issue exists, but the Bicep report attributes it to another root cause.

- The Bicep report has an issue for this operation (`function.missing` on `Microsoft.Network/vpnGateways/vpnConnections`: Bicep function `stoppacketcapture` on `Microsoft.Network/vpnGateways/vpnConnections`: the POST exists in TypeSpec but is an action on `Microsoft.Network/vpnGateways`.). It is not an ancestor-action candidate because the Bicep report attributes the root cause to the child resource's 4 other operation(s) under “ARM operation decorator does not match the HTTP verb” (`GET …/Microsoft.Network/vpnGateways/{gatewayName}/vpnConnections/{connectionName}`, `PUT …/Microsoft.Network/vpnGateways/{gatewayName}/vpnConnections/{connectionName}`, `DELETE …/Microsoft.Network/vpnGateways/{gatewayName}/vpnConnections/{connectionName}`, `GET …/Microsoft.Network/vpnGateways/{gatewayName}/vpnConnections`); registering that child resource and attaching this action to it resolves both.
- [Bicep spec issues](https://github.com/markcowl/azure-rest-api-specs/blob/ca201401d16ab59a0049b49d113d2b6930abe6e6/Report_20261208_arm-bicep-parity/specs/network__resource-manager__Microsoft.Network__Network.md)

**Evidence:**

- The semantic operation resolves to `POST /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/vpnGateways/{gatewayName}/vpnConnections/{vpnConnectionName}/stoppacketcapture`.
- The diagnostic names the referenced model `VpnGateway`.
- 1 resolved resource record(s) contain the exact semantic operation.
- Current registered owner(s): `Microsoft.Network/vpnGateways` at `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/vpnGateways/{gatewayName}`.

**Correlated resource records and operations:**

- [`Microsoft.Network/vpnGateways`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/network/resource-manager/Microsoft.Network/Network/VpnGateway.tsp#L14)
  - Scope: resource group scope
  - Resource instance path: `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/vpnGateways/{gatewayName}`
  - Operations:
    - [`createOrUpdate`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/network/resource-manager/Microsoft.Network/Network/VpnGateway.tsp#L91) — `PUT` (createOrUpdate)
    - [`delete`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/network/resource-manager/Microsoft.Network/Network/VpnGateway.tsp#L117) — `DELETE` (delete)
    - [`get`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/network/resource-manager/Microsoft.Network/Network/VpnGateway.tsp#L84) — `GET` (read)
    - [`list`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/network/resource-manager/Microsoft.Network/Network/VpnGateway.tsp#L143) — `GET` (list)
    - [`listByResourceGroup`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/network/resource-manager/Microsoft.Network/Network/VpnGateway.tsp#L132) — `GET` (list)
    - [`listByVpnGateway`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/network/resource-manager/Microsoft.Network/Network/VpnGateway.tsp#L306) — `GET` (action)
    - [`reset`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/network/resource-manager/Microsoft.Network/Network/VpnGateway.tsp#L155) — `POST` (action)
    - [`startPacketCapture`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/network/resource-manager/Microsoft.Network/Network/VpnGateway.tsp#L177) — `POST` (action)
    - [`stopPacketCapture`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/network/resource-manager/Microsoft.Network/Network/VpnGateway.tsp#L196) — `POST` (action)
    - [`updateTags`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/network/resource-manager/Microsoft.Network/Network/VpnGateway.tsp#L101) — `PATCH` (update)
    - [`vpnConnectionsCreateOrUpdate`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/network/resource-manager/Microsoft.Network/Network/VpnGateway.tsp#L228) — `PUT` (action)
    - [`vpnConnectionsDelete`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/network/resource-manager/Microsoft.Network/Network/VpnGateway.tsp#L250) — `DELETE` (action)
    - [`vpnConnectionsGet`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/network/resource-manager/Microsoft.Network/Network/VpnGateway.tsp#L215) — `GET` (action)
    - [`vpnConnectionsStartPacketCapture`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/network/resource-manager/Microsoft.Network/Network/VpnGateway.tsp#L270) — `POST` (action)
    - [`vpnConnectionsStopPacketCapture`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/network/resource-manager/Microsoft.Network/Network/VpnGateway.tsp#L288) — `POST` (action)
