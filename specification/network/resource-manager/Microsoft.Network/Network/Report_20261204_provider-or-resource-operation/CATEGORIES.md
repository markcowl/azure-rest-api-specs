# Categorized ARM operation findings

- Spec: `specification/network/resource-manager/Microsoft.Network/Network`
- Source commit: `8e8e976d905118afc4132737d6ffcadf000a1b3f`
- [Executive summary and category key](../../../../../../documentation/typespec-arm-resource-data/Report_20261204_provider-or-resource-operation/SUMMARY.md)
- [Original rule diagnostics](README.md)

Supplementary route and response matches are potential issues, not rule diagnostics. Review recommendations before applying them.

## Unregistered resource (1)

### PORO-2BE384721868A2EC — Unregistered resource

**Operation:** [`Microsoft.Network.NetworkSecurityPerimeterOperationStatusesOperationGroup.get`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/network/resource-manager/Microsoft.Network/Network/routes.tsp#L364)  
**HTTP:** `GET /subscriptions/{subscriptionId}/providers/Microsoft.Network/locations/{location}/networkSecurityPerimeterOperationStatuses/{operationId}`  
**Origin:** [Rule diagnostic](README.md#poro-2be384721868a2ec)  
**Diagnostic:** The resource "OperationStatusResult" for this operation is not a registered ARM resource. Use a standard resource template or a resource registration decorator.  
**Recommended fix:** Register `OperationStatusResult` with the appropriate ARM resource registration decorator or resource template. `@Legacy.customAzureResource` alone does not register a resource. Confirm that this is the intended resource model.

**Evidence:**

- The rule reports that `OperationStatusResult` is not registered.

## Provider operation (1)

### PORO-95F5E191415FD1F2 — Provider operation

**Operation:** [`Microsoft.Network.LoadBalancersOperationGroup.swapPublicIpAddresses`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/network/resource-manager/Microsoft.Network/Network/routes.tsp#L324)  
**HTTP:** `POST /subscriptions/{subscriptionId}/providers/Microsoft.Network/locations/{location}/setLoadBalancerFrontendPublicIpAddresses`  
**Origin:** [Rule diagnostic](README.md#poro-95f5e191415fd1f2)  
**Diagnostic:** This action operation looks like an ARM resource operation. Use an ARM resource operation decorator or template associated with a registered resource model.  
**Recommended fix:** If this operation is genuinely provider-scoped, add `@providerOperation` or use a provider operation template.

**Evidence:**

- Subscription, location-qualified provider route; no registered resource instance matched.
- Successful response 200 has no body.
- Successful response 202 has no body.

## Needs review (2)

### PORO-206EEBB31925B6AC — Needs review

**Operation:** [`Microsoft.Network.ExpressRouteLags.membersList`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/network/resource-manager/Microsoft.Network/Network/ExpressRouteLag.tsp#L254)  
**HTTP:** `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/expressRouteLags/{expressRouteLagName}/links/{linkName}/members`  
**Origin:** [Rule diagnostic](README.md#poro-206eebb31925b6ac)  
**Diagnostic:** This operation is not classified as an ARM resource operation. Mark it with @providerOperation or use a standard provider operation template.  
**Recommended fix:** Review the operation and its response. Register and associate the intended resource if it is a resource operation; use `@providerOperation` only if it is genuinely a provider operation.

**Evidence:**

- The available route, registration, and response evidence does not establish one of the more specific categories.
- Successful response 200 body: `Microsoft.Network.ExpressRouteLagMemberListResult` (resource-list).

### PORO-8F12A81A6A8F9EF7 — Needs review

**Operation:** [`Microsoft.Network.NetworkWatchers.connectionAnalyzersList`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L542)  
**HTTP:** `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/networkWatchers/{networkWatcherName}/connectionAnalyzers`  
**Origin:** [Rule diagnostic](README.md#poro-8f12a81a6a8f9ef7)  
**Diagnostic:** This operation is not classified as an ARM resource operation. Mark it with @providerOperation or use a standard provider operation template.  
**Recommended fix:** Review the operation and its response. Register and associate the intended resource if it is a resource operation; use `@providerOperation` only if it is genuinely a provider operation.

**Evidence:**

- The available route, registration, and response evidence does not establish one of the more specific categories.
- Successful response 200 body: `Microsoft.Network.ConnectionAnalyzerListResult` (resource-list).
