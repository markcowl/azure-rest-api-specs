# PORO violations: hybridconnectivity › Microsoft.HybridConnectivity/HybridConnectivity

[← PORO correlation](../lint-correlation.md)

Bicep issues for this project: [hybridconnectivity › Microsoft.HybridConnectivity/HybridConnectivity](../specs/hybridconnectivity__resource-manager__Microsoft.HybridConnectivity__HybridConnectivity.md)

## No change to Bicep types (2)

- [PORO-69FED482C2F37FE5](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/hybridconnectivity/resource-manager/Microsoft.HybridConnectivity/HybridConnectivity/PublicCloud.tsp#L469) `provider-operation` POST `/subscriptions/{subscriptionId}/providers/Microsoft.HybridConnectivity/generateAwsTemplate` — `post`
  - POST `generateAwsTemplate` is not a list* action; Bicep only exposes list* actions as functions.
- [PORO-9188E8CECC880F0C](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/hybridconnectivity/resource-manager/Microsoft.HybridConnectivity/HybridConnectivity/PublicCloud.tsp#L498) `provider-operation` POST `/subscriptions/{subscriptionId}/providers/Microsoft.HybridConnectivity/generateGcpTemplate` — `post`
  - POST `generateGcpTemplate` is not a list* action; Bicep only exposes list* actions as functions.
