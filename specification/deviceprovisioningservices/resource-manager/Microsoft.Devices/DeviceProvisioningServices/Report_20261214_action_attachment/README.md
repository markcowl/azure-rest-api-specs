# arm-resource-action-attachment details

- Spec: `specification/deviceprovisioningservices/resource-manager/Microsoft.Devices/DeviceProvisioningServices`
- Source commit: `7efda05c149aa3e70039cc4550335f58c321e763`
- Status: `succeeded-findings`
- Rule: `@azure-tools/typespec-azure-resource-manager/arm-resource-action-attachment`
- Operation correlation: `semantic-operation-identity`
- [Aggregate report](../../../../../../documentation/typespec-arm-resource-data/Report_20261214_action_attachment/README.md)
- [Machine-readable diagnostics](diagnostics.json)

## Findings

### ARAA-80ECF0F6D9448D1A

**Operation:** [`Microsoft.Devices.ProvisioningServiceDescriptions.listKeysForKeyName`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/deviceprovisioningservices/resource-manager/Microsoft.Devices/DeviceProvisioningServices/ProvisioningServiceDescription.tsp#L207)  
**Location:** [`specification/deviceprovisioningservices/resource-manager/Microsoft.Devices/DeviceProvisioningServices/ProvisioningServiceDescription.tsp:207:3`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/deviceprovisioningservices/resource-manager/Microsoft.Devices/DeviceProvisioningServices/ProvisioningServiceDescription.tsp#L207)  
**HTTP:** `POST /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Devices/provisioningServices/{provisioningServiceName}/keys/{keyName}/listkeys`  
**Diagnostic (warning, ancestor-resource-action):** The action should be attached to the appropriate resource. The operation path contains the resource segment 'keys/{keyName}' beyond the instance path of resource 'ProvisioningServiceDescription'. Correct the path, or attach the action operation to the appropriate resource, creating intermediate resources if necessary.  
**Correlation:** `matched`  
**Recommendation (reattach-resource-action):** The action should be attached to the appropriate resource, using the last child type/{name} segment `keys/{keyName}` in the operation path. If the route is correct, attach the action to that child resource and register intermediate resources if necessary; if the extra segments are accidental, correct the route instead. Preserve the intended wire contract. The suggested remediation has not been validated.

**Bicep parity:** Matches the Bicep [“Action attached to an ancestor resource (extra resource segments in the route)”](https://github.com/markcowl/azure-rest-api-specs/blob/ca201401d16ab59a0049b49d113d2b6930abe6e6/Report_20261208_arm-bicep-parity/poro-gaps.md#registered-ancestor) candidate.

- Candidate: BPC-3D0D4FE2AE57C726; Bicep issue [`Microsoft.Devices/provisioningServices/keys`](https://github.com/markcowl/azure-rest-api-specs/blob/ca201401d16ab59a0049b49d113d2b6930abe6e6/Report_20261208_arm-bicep-parity/specs/deviceprovisioningservices__resource-manager__Microsoft.Devices__DeviceProvisioningServices.md) — Bicep function `listkeys` on `Microsoft.Devices/provisioningServices/keys`: the POST exists in TypeSpec but is an action on `Microsoft.Devices/provisioningServices`.
- Bicep analysis: POST `Microsoft.Devices/provisioningServices/{provisioningServiceName}/keys/{keyName}/listkeys` is an action on `ProvisioningServiceDescription` (`Microsoft.Devices/provisioningServices/{provisioningServiceName}`), but the action path has extra segments `/keys/{keyName}` that are not modeled as a resource.
- Owner agreement (`agrees`): The rule reports this operation, and its terminal segment `keys/{keyName}` names the same owner type as the Bicep issue (`Microsoft.Devices/provisioningServices/keys`).
- [Source at Bicep specs commit `7008c2cc8b`](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/deviceprovisioningservices/resource-manager/Microsoft.Devices/DeviceProvisioningServices/ProvisioningServiceDescription.tsp#L193)

**Evidence:**

- The semantic operation resolves to `POST /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Devices/provisioningServices/{provisioningServiceName}/keys/{keyName}/listkeys`.
- The diagnostic names the referenced model `ProvisioningServiceDescription`.
- 1 resolved resource record(s) contain the exact semantic operation.
- Current registered owner(s): `Microsoft.Devices/provisioningServices` at `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Devices/provisioningServices/{provisioningServiceName}`.

**Correlated resource records and operations:**

- [`Microsoft.Devices/provisioningServices`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/deviceprovisioningservices/resource-manager/Microsoft.Devices/DeviceProvisioningServices/ProvisioningServiceDescription.tsp#L13)
  - Scope: resource group scope
  - Resource instance path: `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Devices/provisioningServices/{provisioningServiceName}`
  - Operations:
    - [`createOrUpdate`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/deviceprovisioningservices/resource-manager/Microsoft.Devices/DeviceProvisioningServices/ProvisioningServiceDescription.tsp#L118) — `PUT` (createOrUpdate)
    - [`delete`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/deviceprovisioningservices/resource-manager/Microsoft.Devices/DeviceProvisioningServices/ProvisioningServiceDescription.tsp#L140) — `DELETE` (delete)
    - [`get`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/deviceprovisioningservices/resource-manager/Microsoft.Devices/DeviceProvisioningServices/ProvisioningServiceDescription.tsp#L112) — `GET` (read)
    - [`listByResourceGroup`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/deviceprovisioningservices/resource-manager/Microsoft.Devices/DeviceProvisioningServices/ProvisioningServiceDescription.tsp#L155) — `GET` (list)
    - [`listBySubscription`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/deviceprovisioningservices/resource-manager/Microsoft.Devices/DeviceProvisioningServices/ProvisioningServiceDescription.tsp#L164) — `GET` (list)
    - [`listKeys`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/deviceprovisioningservices/resource-manager/Microsoft.Devices/DeviceProvisioningServices/ProvisioningServiceDescription.tsp#L189) — `POST` (action)
    - [`listKeysForKeyName`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/deviceprovisioningservices/resource-manager/Microsoft.Devices/DeviceProvisioningServices/ProvisioningServiceDescription.tsp#L202) — `POST` (action)
    - [`listValidSkus`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/deviceprovisioningservices/resource-manager/Microsoft.Devices/DeviceProvisioningServices/ProvisioningServiceDescription.tsp#L173) — `GET` (action)
    - [`update`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/deviceprovisioningservices/resource-manager/Microsoft.Devices/DeviceProvisioningServices/ProvisioningServiceDescription.tsp#L129) — `PATCH` (update)
