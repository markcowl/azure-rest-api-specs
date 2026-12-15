# model-as-resource details

- Spec: `specification/privatedns/resource-manager/Microsoft.Network/PrivateDns`
- Source commit: `27731940fbefb9f976cc56b92e67d51983c471d6`
- Status: `succeeded-findings`
- Rule: `@azure-tools/typespec-azure-resource-manager/model-as-resource`
- Operation correlation: `semantic-operation-identity`
- [Aggregate report](../../../../../../documentation/typespec-arm-resource-data/Report_20261214_model-as-resource/README.md)
- [Machine-readable diagnostics](diagnostics.json)

## Findings

### MAR-35AC8D293B56D83A

**Operation:** [`Microsoft.Network.PrivateZones.recordSetsList`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/privatedns/resource-manager/Microsoft.Network/PrivateDns/PrivateZone.tsp#L168)  
**Location:** [`specification/privatedns/resource-manager/Microsoft.Network/PrivateDns/PrivateZone.tsp:168:3`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/privatedns/resource-manager/Microsoft.Network/PrivateDns/PrivateZone.tsp#L168)  
**HTTP:** `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/privateDnsZones/{privateZoneName}/aLL`  
**Diagnostic (warning, model-as-resource):** This GET operation looks like a resource operation. Use @armResourceList or the corresponding standard ARM resource operation template instead of an action or unregistered operation.  
**Correlation:** `matched`  
**Recommendation (correct-resource-operation-decorator):** Review whether this operation is intended to be a resource lifecycle or list operation. If so, use `@armResourceList` with the exact appropriate registered resource model, or use a matching standard ARM resource operation template. If it is genuinely an action, preserve its current route and HTTP verb and review whether the inferred resource shape is intentional; changing the verb is not an automatic fix. The suggested remediation has not been validated.

**Evidence:**

- The semantic operation resolves to `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/privateDnsZones/{privateZoneName}/aLL`.
- The rule classified this operation as resource-shaped using decorators and parameter metadata. This is not proof of intended scope; classification requires review.
- The diagnostic reports HTTP verb `GET`.
- The rule recommends `@armResourceList` from the matched route and response shape.
- 1 resolved resource record(s) contain the exact semantic operation.

**Correlated resource records and operations:**

- [`Microsoft.Network/privateDnsZones`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/privatedns/resource-manager/Microsoft.Network/PrivateDns/PrivateZone.tsp#L13)
  - Scope: resource group scope
  - Resource instance path: `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/privateDnsZones/{privateZoneName}`
  - Operations:
    - [`createOrUpdate`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/privatedns/resource-manager/Microsoft.Network/PrivateDns/PrivateZone.tsp#L55) — `PUT` (createOrUpdate)
    - [`delete`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/privatedns/resource-manager/Microsoft.Network/PrivateDns/PrivateZone.tsp#L107) — `DELETE` (delete)
    - [`get`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/privatedns/resource-manager/Microsoft.Network/PrivateDns/PrivateZone.tsp#L49) — `GET` (read)
    - [`list`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/privatedns/resource-manager/Microsoft.Network/PrivateDns/PrivateZone.tsp#L145) — `GET` (list)
    - [`listByResourceGroup`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/privatedns/resource-manager/Microsoft.Network/PrivateDns/PrivateZone.tsp#L129) — `GET` (list)
    - [`recordSetsList`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/privatedns/resource-manager/Microsoft.Network/PrivateDns/PrivateZone.tsp#L161) — `GET` (action)
    - [`update`](https://github.com/Azure/azure-rest-api-specs/blob/27731940fbefb9f976cc56b92e67d51983c471d6/specification/privatedns/resource-manager/Microsoft.Network/PrivateDns/PrivateZone.tsp#L88) — `PATCH` (update)
