# Categorized ARM operation findings

- Spec: `specification/servicefabric/resource-manager/Microsoft.ServiceFabric/ServiceFabric`
- Source commit: `8e8e976d905118afc4132737d6ffcadf000a1b3f`
- [Executive summary and category key](../../../../../../documentation/typespec-arm-resource-data/Report_20261204_provider-or-resource-operation/SUMMARY.md)
- [Original rule diagnostics](README.md)

Supplementary route and response matches are potential issues, not rule diagnostics. Review recommendations before applying them.

## Needs review (2)

### PORO-9A502D458071A3C3 — Needs review

**Operation:** [`Microsoft.ServiceFabric.ClusterVersionsOperationGroup.get`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/servicefabric/resource-manager/Microsoft.ServiceFabric/ServiceFabric/ClusterCodeVersions.tsp#L27)  
**HTTP:** `GET /subscriptions/{subscriptionId}/providers/Microsoft.ServiceFabric/locations/{location}/clusterVersions/{clusterVersion}`  
**Origin:** [Rule diagnostic](README.md#poro-9a502d458071a3c3)  
**Diagnostic:** This read operation looks like an ARM resource operation. Use an ARM resource operation decorator or template associated with a registered resource model.  
**Recommended fix:** Review the operation and its response. Register and associate the intended resource if it is a resource operation; use `@providerOperation` only if it is genuinely a provider operation.

**Evidence:**

- The available route, registration, and response evidence does not establish one of the more specific categories.
- Successful response 200 body: `Azure.ResourceManager.ResourceListResult<Microsoft.ServiceFabric.ClusterCodeVersions>` (resource-list).

### PORO-A1BEF4FEAD4D4975 — Needs review

**Operation:** [`Microsoft.ServiceFabric.ClusterVersionsOperationGroup.getByEnvironment`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/servicefabric/resource-manager/Microsoft.ServiceFabric/ServiceFabric/ClusterCodeVersions.tsp#L50)  
**HTTP:** `GET /subscriptions/{subscriptionId}/providers/Microsoft.ServiceFabric/locations/{location}/environments/{environment}/clusterVersions/{clusterVersion}`  
**Origin:** [Rule diagnostic](README.md#poro-a1bef4fead4d4975)  
**Diagnostic:** This read operation looks like an ARM resource operation. Use an ARM resource operation decorator or template associated with a registered resource model.  
**Recommended fix:** Review the operation and its response. Register and associate the intended resource if it is a resource operation; use `@providerOperation` only if it is genuinely a provider operation.

**Evidence:**

- The available route, registration, and response evidence does not establish one of the more specific categories.
- Successful response 200 body: `Azure.ResourceManager.ResourceListResult<Microsoft.ServiceFabric.ClusterCodeVersions>` (resource-list).
