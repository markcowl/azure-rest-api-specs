# no-resource-name-conflict details

- Spec: `specification/app/resource-manager/Microsoft.App/ContainerApps`
- Source commit: `8d01d9039a4cdac41a988fadce162e867e461248`
- Status: `succeeded-findings`
- Rule: `@azure-tools/typespec-azure-resource-manager/no-resource-name-conflict`
- Operation correlation: `logical-name-and-path`
- [Aggregate report](../../../../../../documentation/typespec-arm-resource-data/Report_20261230_no-resource-name-conflict-main/README.md)
- [Machine-readable diagnostics](diagnostics.json)

## Conflicts

### NRNC-B9BA76D3D136

**Logical resource name:** `ContainerAppLabelHistory`  
**Diagnostic:** [`specification/app/resource-manager/Microsoft.App/ContainerApps/LabelHistory.tsp:141:3`](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/app/resource-manager/Microsoft.App/ContainerApps/LabelHistory.tsp#L141)  
**Correlation:** `matched`  
**Recommendation (add-template-resource-name):** Give the operation set containing `getLabelHistory` a distinct logical resource name such as `ContainerAppLabelHistoryResourceGroup`. Pass that name through the `LabelHistoryOps.Read` invocation using its `OverrideResourceName` argument, or add a `ResourceName` parameter to the containing interface template `ContainerAppsLabelHistory` and forward it consistently to every lifecycle/list operation for this resource.

**Evidence:**

- `getLabelHistory` is a `GET` read operation at [source](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/app/resource-manager/Microsoft.App/ContainerApps/LabelHistory.tsp#L141).
- It is instantiated from `LabelHistoryOps.Read`.
- It is declared in interface `ContainerAppsLabelHistory` at [source](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/app/resource-manager/Microsoft.App/ContainerApps/LabelHistory.tsp#L138).
- The conflicting operation resolves to `Microsoft.App/containerApps/labelHistories`.

**Conflicting resources and operations:**

- [`Microsoft.App/containerApps/labelHistories`](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/app/resource-manager/Microsoft.App/ContainerApps/LabelHistory.tsp#L33)
  - Scope: resource group scope
  - Resource instance path: `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.App/containerApps/{containerAppName}/labelHistories/{labelName}`
  - Operations:
    - [`deleteLabelHistory`](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/app/resource-manager/Microsoft.App/ContainerApps/LabelHistory.tsp#L148) — `DELETE` (delete)
    - [`getLabelHistory`](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/app/resource-manager/Microsoft.App/ContainerApps/LabelHistory.tsp#L141) — `GET` (read)
    - [`listLabelHistory`](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/app/resource-manager/Microsoft.App/ContainerApps/LabelHistory.tsp#L155) — `GET` (list)
- [`Microsoft.App/containerApps/labelHistory`](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/app/resource-manager/Microsoft.App/ContainerApps/LabelHistory.tsp#L15)
  - Scope: resource group scope
  - Resource instance path: `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.App/containerApps/{containerAppName}/labelHistory/{labelName}`
  - Operations:
    - [`deleteLabelHistory`](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/app/resource-manager/Microsoft.App/ContainerApps/LabelHistory.tsp#L113) — `DELETE` (delete)
    - [`getLabelHistory`](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/app/resource-manager/Microsoft.App/ContainerApps/LabelHistory.tsp#L106) — `GET` (read)
    - [`listLabelHistory`](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/app/resource-manager/Microsoft.App/ContainerApps/LabelHistory.tsp#L120) — `GET` (list)
