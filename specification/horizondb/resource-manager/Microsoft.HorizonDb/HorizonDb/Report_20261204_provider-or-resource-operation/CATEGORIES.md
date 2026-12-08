# Categorized ARM operation findings

- Spec: `specification/horizondb/resource-manager/Microsoft.HorizonDb/HorizonDb`
- Source commit: `8e8e976d905118afc4132737d6ffcadf000a1b3f`
- [Executive summary and category key](../../../../../../documentation/typespec-arm-resource-data/Report_20261204_provider-or-resource-operation/SUMMARY.md)
- [Original rule diagnostics](README.md)

Supplementary route and response matches are potential issues, not rule diagnostics. Review recommendations before applying them.

## Unregistered resource (4)

### PORO-DA074789C53FAE82 — Unregistered resource

**Operation:** [`Microsoft.HorizonDb.PrivateEndpointConnections.get`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/horizondb/resource-manager/Microsoft.HorizonDb/HorizonDb/private-endpoint-connections.tsp#L14)  
**HTTP:** `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.HorizonDb/clusters/{clusterName}/privateEndpointConnections/{privateEndpointConnectionName}`  
**Origin:** [Rule diagnostic](README.md#poro-da074789c53fae82)  
**Diagnostic:** The resource "PrivateEndpointConnectionResource" for this operation is not a registered ARM resource. Use a standard resource template or a resource registration decorator.  
**Recommended fix:** Register `PrivateEndpointConnectionResource` with the appropriate ARM resource registration decorator or resource template. `@Legacy.customAzureResource` alone does not register a resource. Confirm that this is the intended resource model.

**Evidence:**

- The rule reports that `PrivateEndpointConnectionResource` is not registered.

### PORO-0F78A0BFC6F1673B — Unregistered resource

**Operation:** [`Microsoft.HorizonDb.PrivateEndpointConnections.list`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/horizondb/resource-manager/Microsoft.HorizonDb/HorizonDb/private-endpoint-connections.tsp#L20)  
**HTTP:** `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.HorizonDb/clusters/{clusterName}/privateEndpointConnections`  
**Origin:** [Rule diagnostic](README.md#poro-0f78a0bfc6f1673b)  
**Diagnostic:** The resource "PrivateEndpointConnectionResource" for this operation is not a registered ARM resource. Use a standard resource template or a resource registration decorator.  
**Recommended fix:** Register `PrivateEndpointConnectionResource` with the appropriate ARM resource registration decorator or resource template. `@Legacy.customAzureResource` alone does not register a resource. Confirm that this is the intended resource model.

**Evidence:**

- The rule reports that `PrivateEndpointConnectionResource` is not registered.

### PORO-0F09BF608426EE6B — Unregistered resource

**Operation:** [`Microsoft.HorizonDb.PrivateEndpointConnections.approveOrReject`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/horizondb/resource-manager/Microsoft.HorizonDb/HorizonDb/private-endpoint-connections.tsp#L27)  
**HTTP:** `PUT /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.HorizonDb/clusters/{clusterName}/privateEndpointConnections/{privateEndpointConnectionName}`  
**Origin:** [Rule diagnostic](README.md#poro-0f09bf608426ee6b)  
**Diagnostic:** The resource "PrivateEndpointConnectionResource" for this operation is not a registered ARM resource. Use a standard resource template or a resource registration decorator.  
**Recommended fix:** Register `PrivateEndpointConnectionResource` with the appropriate ARM resource registration decorator or resource template. `@Legacy.customAzureResource` alone does not register a resource. Confirm that this is the intended resource model.

**Evidence:**

- The rule reports that `PrivateEndpointConnectionResource` is not registered.

### PORO-B570CB6623D1A06E — Unregistered resource

**Operation:** [`Microsoft.HorizonDb.PrivateEndpointConnections.delete`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/horizondb/resource-manager/Microsoft.HorizonDb/HorizonDb/private-endpoint-connections.tsp#L35)  
**HTTP:** `DELETE /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.HorizonDb/clusters/{clusterName}/privateEndpointConnections/{privateEndpointConnectionName}`  
**Origin:** [Rule diagnostic](README.md#poro-b570cb6623d1a06e)  
**Diagnostic:** The resource "PrivateEndpointConnectionResource" for this operation is not a registered ARM resource. Use a standard resource template or a resource registration decorator.  
**Recommended fix:** Register `PrivateEndpointConnectionResource` with the appropriate ARM resource registration decorator or resource template. `@Legacy.customAzureResource` alone does not register a resource. Confirm that this is the intended resource model.

**Evidence:**

- The rule reports that `PrivateEndpointConnectionResource` is not registered.
