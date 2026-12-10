# PORO violations: servicefabric › Microsoft.ServiceFabric/ServiceFabric

[← PORO correlation](../lint-correlation.md)

Bicep issues for this project: [servicefabric › Microsoft.ServiceFabric/ServiceFabric](../specs/servicefabric__resource-manager__Microsoft.ServiceFabric__ServiceFabric.md)

## Type/function not in Bicep (2)

- [PORO-9A502D458071A3C3](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/servicefabric/resource-manager/Microsoft.ServiceFabric/ServiceFabric/ClusterCodeVersions.tsp#L27) `needs-review` GET `/subscriptions/{subscriptionId}/providers/Microsoft.ServiceFabric/locations/{location}/clusterVersions/{clusterVersion}` — `get`
  - Bicep has no resource type `Microsoft.ServiceFabric/locations/clusterVersions` in `servicefabric`.
- [PORO-A1BEF4FEAD4D4975](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/servicefabric/resource-manager/Microsoft.ServiceFabric/ServiceFabric/ClusterCodeVersions.tsp#L50) `needs-review` GET `/subscriptions/{subscriptionId}/providers/Microsoft.ServiceFabric/locations/{location}/environments/{environment}/clusterVersions/{clusterVersion}` — `getByEnvironment`
  - Bicep has no resource type `Microsoft.ServiceFabric/locations/environments/clusterVersions` in `servicefabric`.
