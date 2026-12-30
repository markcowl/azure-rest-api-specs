# no-resource-name-conflict details

- Spec: `specification/iothub/resource-manager/Microsoft.Devices/IoTHub`
- Source commit: `8d01d9039a4cdac41a988fadce162e867e461248`
- Status: `succeeded-findings`
- Rule: `@azure-tools/typespec-azure-resource-manager/no-resource-name-conflict`
- Operation correlation: `logical-name-and-path`
- [Aggregate report](../../../../../../documentation/typespec-arm-resource-data/Report_20261230_no-resource-name-conflict-main/README.md)
- [Machine-readable diagnostics](diagnostics.json)

## Conflicts

### NRNC-AFFCD9805E83

**Logical resource name:** `IotHubDescription`  
**Diagnostic:** [`specification/iothub/resource-manager/Microsoft.Devices/IoTHub/IotHubDescription.tsp:191:3`](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/iothub/resource-manager/Microsoft.Devices/IoTHub/IotHubDescription.tsp#L191)  
**Correlation:** `matched`  
**Recommendation (override-operation-resource-name):** Set the optional resource-name argument on the ARM resource decorator for `getJob` to a distinct value such as `IotHubDescriptionResourceGroup`, and use the same value for every operation that belongs to this resolved resource. If the operations are currently declared independently, refactor them into one resource operation interface so the name is defined once.

**Evidence:**

- `getJob` is a `GET` read operation at [source](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/iothub/resource-manager/Microsoft.Devices/IoTHub/IotHubDescription.tsp#L191).
- It is instantiated from `ArmResourceRead`.
- It is declared in interface `IotHubDescriptions` at [source](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/iothub/resource-manager/Microsoft.Devices/IoTHub/IotHubDescription.tsp#L61).
- The conflicting operation resolves to `Microsoft.Devices/IotHubs/jobs`.

**Conflicting resources and operations:**

- [`Microsoft.Devices/IotHubs/jobs`](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/iothub/resource-manager/Microsoft.Devices/IoTHub/IotHubDescription.tsp#L13)
  - Scope: resource group scope
  - Resource instance path: `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Devices/IotHubs/{resourceName}/jobs/{jobId}`
  - Operations:
    - [`getJob`](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/iothub/resource-manager/Microsoft.Devices/IoTHub/IotHubDescription.tsp#L191) — `GET` (read)
- [`Microsoft.Devices/IotHubs`](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/iothub/resource-manager/Microsoft.Devices/IoTHub/IotHubDescription.tsp#L13)
  - Scope: resource group scope
  - Resource instance path: `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Devices/IotHubs/{resourceName}`
  - Operations:
    - [`createOrUpdate`](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/iothub/resource-manager/Microsoft.Devices/IoTHub/IotHubDescription.tsp#L72) — `PUT` (createOrUpdate)
    - [`delete`](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/iothub/resource-manager/Microsoft.Devices/IoTHub/IotHubDescription.tsp#L115) — `DELETE` (delete)
    - [`exportDevices`](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/iothub/resource-manager/Microsoft.Devices/IoTHub/IotHubDescription.tsp#L310) — `POST` (action)
    - [`get`](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/iothub/resource-manager/Microsoft.Devices/IoTHub/IotHubDescription.tsp#L64) — `GET` (read)
    - [`getEndpointHealth`](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/iothub/resource-manager/Microsoft.Devices/IoTHub/IotHubDescription.tsp#L229) — `GET` (action)
    - [`getKeysForKeyName`](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/iothub/resource-manager/Microsoft.Devices/IoTHub/IotHubDescription.tsp#L288) — `POST` (action)
    - [`getQuotaMetrics`](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/iothub/resource-manager/Microsoft.Devices/IoTHub/IotHubDescription.tsp#L213) — `GET` (action)
    - [`getValidSkus`](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/iothub/resource-manager/Microsoft.Devices/IoTHub/IotHubDescription.tsp#L159) — `GET` (action)
    - [`importDevices`](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/iothub/resource-manager/Microsoft.Devices/IoTHub/IotHubDescription.tsp#L323) — `POST` (action)
    - [`listByResourceGroup`](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/iothub/resource-manager/Microsoft.Devices/IoTHub/IotHubDescription.tsp#L137) — `GET` (list)
    - [`listBySubscription`](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/iothub/resource-manager/Microsoft.Devices/IoTHub/IotHubDescription.tsp#L148) — `GET` (list)
    - [`listJobs`](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/iothub/resource-manager/Microsoft.Devices/IoTHub/IotHubDescription.tsp#L175) — `GET` (action)
    - [`listKeys`](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/iothub/resource-manager/Microsoft.Devices/IoTHub/IotHubDescription.tsp#L273) — `POST` (action)
    - [`manualFailover`](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/iothub/resource-manager/Microsoft.Devices/IoTHub/IotHubDescription.tsp#L336) — `POST` (action)
    - [`testAllRoutes`](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/iothub/resource-manager/Microsoft.Devices/IoTHub/IotHubDescription.tsp#L245) — `POST` (action)
    - [`testRoute`](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/iothub/resource-manager/Microsoft.Devices/IoTHub/IotHubDescription.tsp#L259) — `POST` (action)
    - [`update`](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/iothub/resource-manager/Microsoft.Devices/IoTHub/IotHubDescription.tsp#L95) — `PATCH` (update)
