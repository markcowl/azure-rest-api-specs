# PORO violations: network › Microsoft.Network/Network

[← PORO correlation](../lint-correlation.md)

Bicep issues for this project: [network › Microsoft.Network/Network](../specs/network__resource-manager__Microsoft.Network__Network.md)

## Related to a Bicep issue (effect unknown) (1)

- [PORO-8F12A81A6A8F9EF7](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/network/resource-manager/Microsoft.Network/Network/NetworkWatcher.tsp#L542) `needs-review` GET `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/networkWatchers/{networkWatcherName}/connectionAnalyzers` — `connectionAnalyzersList`
  - Linked to a Bicep issue on the same resource type; effect of resolving it is unknown.
  - Bicep issue: [specification/network/resource-manager/Microsoft.Network/Network|register-resource|resource.not-recognized|Microsoft.Network/networkWatchers/connectionAnalyzers|TypeSpec declares PUT `connectionAnalyzersCreate`, GET `connectionAnalyzersGet` for `Microsoft.Network/networkWatchers/connectionAnalyzers`, but as extra operations on the parent resource `Microsoft.Network/networkWatchers`; resolveArmResources returns no resource of this type.](../specs/network__resource-manager__Microsoft.Network__Network.md#register-resource-6)

## No change to Bicep types (1)

- [PORO-95F5E191415FD1F2](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/network/resource-manager/Microsoft.Network/Network/routes.tsp#L324) `provider-operation` POST `/subscriptions/{subscriptionId}/providers/Microsoft.Network/locations/{location}/setLoadBalancerFrontendPublicIpAddresses` — `swapPublicIpAddresses`
  - POST `setLoadBalancerFrontendPublicIpAddresses` is not a list* action; Bicep only exposes list* actions as functions.

## Type/function not in Bicep (2)

- [PORO-2BE384721868A2EC](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/network/resource-manager/Microsoft.Network/Network/routes.tsp#L364) `unregistered-resource` GET `/subscriptions/{subscriptionId}/providers/Microsoft.Network/locations/{location}/networkSecurityPerimeterOperationStatuses/{operationId}` — `get`
  - Bicep has no resource type `Microsoft.Network/locations/networkSecurityPerimeterOperationStatuses` in `network`.
- [PORO-206EEBB31925B6AC](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/network/resource-manager/Microsoft.Network/Network/ExpressRouteLag.tsp#L254) `needs-review` GET `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/expressRouteLags/{expressRouteLagName}/links/{linkName}/members` — `membersList`
  - Bicep has no resource type `Microsoft.Network/expressRouteLags/links/members` in `network`.
