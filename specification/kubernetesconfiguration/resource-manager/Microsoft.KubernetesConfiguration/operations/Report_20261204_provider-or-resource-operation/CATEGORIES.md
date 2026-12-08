# Categorized ARM operation findings

- Spec: `specification/kubernetesconfiguration/resource-manager/Microsoft.KubernetesConfiguration/operations`
- Source commit: `8e8e976d905118afc4132737d6ffcadf000a1b3f`
- [Executive summary and category key](../../../../../../documentation/typespec-arm-resource-data/Report_20261204_provider-or-resource-operation/SUMMARY.md)
- [Original rule diagnostics](README.md)

Supplementary route and response matches are potential issues, not rule diagnostics. Review recommendations before applying them.

## Unregistered resource (1)

### PORO-A574C4B1A46B27FC — Unregistered resource

**Operation:** [`Microsoft.KubernetesConfiguration.OperationStatusOperationGroup.list`](https://github.com/Azure/azure-rest-api-specs/blob/8e8e976d905118afc4132737d6ffcadf000a1b3f/specification/kubernetesconfiguration/resource-manager/Microsoft.KubernetesConfiguration/operations/routes.tsp#L63)  
**HTTP:** `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{clusterRp}/{clusterResourceName}/{clusterName}/providers/Microsoft.KubernetesConfiguration/operations`  
**Origin:** [Rule diagnostic](README.md#poro-a574c4b1a46b27fc)  
**Diagnostic:** The resource "" for this operation is not a registered ARM resource. Use a standard resource template or a resource registration decorator.  
**Recommended fix:** Register the resource model with the appropriate ARM resource registration decorator or resource template. `@Legacy.customAzureResource` alone does not register a resource. Confirm that this is the intended resource model.

**Evidence:**

- The rule reports that the resource model is not registered.
