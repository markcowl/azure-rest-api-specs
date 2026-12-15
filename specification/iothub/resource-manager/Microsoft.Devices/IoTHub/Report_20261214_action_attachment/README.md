# arm-resource-action-attachment details

- Spec: `specification/iothub/resource-manager/Microsoft.Devices/IoTHub`
- Source commit: `7efda05c149aa3e70039cc4550335f58c321e763`
- Status: `succeeded-findings`
- Rule: `@azure-tools/typespec-azure-resource-manager/arm-resource-action-attachment`
- Operation correlation: `semantic-operation-identity`
- [Aggregate report](../../../../../../documentation/typespec-arm-resource-data/Report_20261214_action_attachment/README.md)
- [Machine-readable diagnostics](diagnostics.json)

## Findings

### ARAA-D7F16F5D5C9643AB

**Operation:** [`Microsoft.Devices.IotHubDescriptions.getKeysForKeyName`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/iothub/resource-manager/Microsoft.Devices/IoTHub/IotHubDescription.tsp#L288)  
**Location:** [`specification/iothub/resource-manager/Microsoft.Devices/IoTHub/IotHubDescription.tsp:288:3`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/iothub/resource-manager/Microsoft.Devices/IoTHub/IotHubDescription.tsp#L288)  
**HTTP:** `POST /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Devices/IotHubs/{resourceName}/IotHubKeys/{keyName}/listkeys`  
**Diagnostic (warning, ancestor-resource-action):** The action should be attached to the appropriate resource. The operation path contains the resource segment 'IotHubKeys/{keyName}' beyond the instance path of resource 'IotHubDescription'. Correct the path, or attach the action operation to the appropriate resource, creating intermediate resources if necessary.  
**Correlation:** `matched`  
**Recommendation (reattach-resource-action):** The action should be attached to the appropriate resource, using the last child type/{name} segment `IotHubKeys/{keyName}` in the operation path. If the route is correct, attach the action to that child resource and register intermediate resources if necessary; if the extra segments are accidental, correct the route instead. Preserve the intended wire contract. The suggested remediation has not been validated.

**Bicep parity:** Matches the Bicep [“Action attached to an ancestor resource (extra resource segments in the route)”](https://github.com/markcowl/azure-rest-api-specs/blob/ca201401d16ab59a0049b49d113d2b6930abe6e6/Report_20261208_arm-bicep-parity/poro-gaps.md#registered-ancestor) candidate.

- Candidate: BPC-3899557127F0B116; Bicep issue [`Microsoft.Devices/IotHubs/IotHubKeys`](https://github.com/markcowl/azure-rest-api-specs/blob/ca201401d16ab59a0049b49d113d2b6930abe6e6/Report_20261208_arm-bicep-parity/specs/iothub__resource-manager__Microsoft.Devices__IoTHub.md) — Bicep function `listkeys` on `Microsoft.Devices/IotHubs/IotHubKeys`: the POST exists in TypeSpec but is an action on `Microsoft.Devices/IotHubs`.
- Bicep analysis: POST `Microsoft.Devices/IotHubs/{resourceName}/IotHubKeys/{keyName}/listkeys` is an action on `IotHubDescription` (`Microsoft.Devices/IotHubs/{resourceName}`), but the action path has extra segments `/IotHubKeys/{keyName}` that are not modeled as a resource.
- Owner agreement (`agrees`): The rule reports this operation, and its terminal segment `IotHubKeys/{keyName}` names the same owner type as the Bicep issue (`Microsoft.Devices/IotHubs/IotHubKeys`).
- [Source at Bicep specs commit `7008c2cc8b`](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/iothub/resource-manager/Microsoft.Devices/IoTHub/IotHubDescription.tsp#L267)

**Evidence:**

- The semantic operation resolves to `POST /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Devices/IotHubs/{resourceName}/IotHubKeys/{keyName}/listkeys`.
- The diagnostic names the referenced model `IotHubDescription`.
- 1 resolved resource record(s) contain the exact semantic operation.
- Current registered owner(s): `Microsoft.Devices/IotHubs` at `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Devices/IotHubs/{resourceName}`.

**Correlated resource records and operations:**

- [`Microsoft.Devices/IotHubs`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/iothub/resource-manager/Microsoft.Devices/IoTHub/IotHubDescription.tsp#L13)
  - Scope: resource group scope
  - Resource instance path: `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Devices/IotHubs/{resourceName}`
  - Operations:
    - [`createOrUpdate`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/iothub/resource-manager/Microsoft.Devices/IoTHub/IotHubDescription.tsp#L70) — `PUT` (createOrUpdate)
    - [`delete`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/iothub/resource-manager/Microsoft.Devices/IoTHub/IotHubDescription.tsp#L111) — `DELETE` (delete)
    - [`exportDevices`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/iothub/resource-manager/Microsoft.Devices/IoTHub/IotHubDescription.tsp#L303) — `POST` (action)
    - [`get`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/iothub/resource-manager/Microsoft.Devices/IoTHub/IotHubDescription.tsp#L62) — `GET` (read)
    - [`getEndpointHealth`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/iothub/resource-manager/Microsoft.Devices/IoTHub/IotHubDescription.tsp#L222) — `GET` (action)
    - [`getKeysForKeyName`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/iothub/resource-manager/Microsoft.Devices/IoTHub/IotHubDescription.tsp#L281) — `POST` (action)
    - [`getQuotaMetrics`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/iothub/resource-manager/Microsoft.Devices/IoTHub/IotHubDescription.tsp#L206) — `GET` (action)
    - [`getValidSkus`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/iothub/resource-manager/Microsoft.Devices/IoTHub/IotHubDescription.tsp#L153) — `GET` (action)
    - [`importDevices`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/iothub/resource-manager/Microsoft.Devices/IoTHub/IotHubDescription.tsp#L316) — `POST` (action)
    - [`listByResourceGroup`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/iothub/resource-manager/Microsoft.Devices/IoTHub/IotHubDescription.tsp#L131) — `GET` (list)
    - [`listBySubscription`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/iothub/resource-manager/Microsoft.Devices/IoTHub/IotHubDescription.tsp#L142) — `GET` (list)
    - [`listJobs`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/iothub/resource-manager/Microsoft.Devices/IoTHub/IotHubDescription.tsp#L169) — `GET` (action)
    - [`listKeys`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/iothub/resource-manager/Microsoft.Devices/IoTHub/IotHubDescription.tsp#L266) — `POST` (action)
    - [`manualFailover`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/iothub/resource-manager/Microsoft.Devices/IoTHub/IotHubDescription.tsp#L329) — `POST` (action)
    - [`testAllRoutes`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/iothub/resource-manager/Microsoft.Devices/IoTHub/IotHubDescription.tsp#L238) — `POST` (action)
    - [`testRoute`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/iothub/resource-manager/Microsoft.Devices/IoTHub/IotHubDescription.tsp#L252) — `POST` (action)
    - [`update`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/iothub/resource-manager/Microsoft.Devices/IoTHub/IotHubDescription.tsp#L93) — `PATCH` (update)
