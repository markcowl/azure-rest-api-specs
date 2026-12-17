# PORO violations: servicefabric › Microsoft.ServiceFabric/ServiceFabric

[← PORO correlation](../lint-correlation.md)

Bicep issues for this project: [servicefabric › Microsoft.ServiceFabric/ServiceFabric](../specs/servicefabric__resource-manager__Microsoft.ServiceFabric__ServiceFabric.md)

## Type/function not in Bicep (2)

- [PORO-1C1EE02F5A062C9F](https://github.com/Azure/azure-rest-api-specs/blob/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/servicefabric/resource-manager/Microsoft.ServiceFabric/ServiceFabric/ClusterCodeVersions.tsp#L28) `needs-review` GET `/subscriptions/{subscriptionId}/providers/Microsoft.ServiceFabric/locations/{location}/clusterVersions/{clusterVersion}` — `get`
  - Bicep has no resource type `Microsoft.ServiceFabric/locations/clusterVersions` in `servicefabric`.
- [PORO-176B9359A7B8754C](https://github.com/Azure/azure-rest-api-specs/blob/9ba187d9cf4a053ec55a3365087b9c533e7f6b7a/specification/servicefabric/resource-manager/Microsoft.ServiceFabric/ServiceFabric/ClusterCodeVersions.tsp#L52) `needs-review` GET `/subscriptions/{subscriptionId}/providers/Microsoft.ServiceFabric/locations/{location}/environments/{environment}/clusterVersions/{clusterVersion}` — `getByEnvironment`
  - Bicep has no resource type `Microsoft.ServiceFabric/locations/environments/clusterVersions` in `servicefabric`.
