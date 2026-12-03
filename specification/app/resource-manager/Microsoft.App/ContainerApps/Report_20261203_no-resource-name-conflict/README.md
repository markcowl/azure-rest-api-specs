# no-resource-name-conflict details

- Spec: `specification/app/resource-manager/Microsoft.App/ContainerApps`
- Source commit: `5b9885a4607421359d9ee65968e7f632f8b7cb3d`
- [Aggregate report](../../../../../../documentation/typespec-arm-resource-data/Report_20261203_no-resource-name-conflict/README.md)
- [Machine-readable diagnostics](diagnostics.json)

## Conflicts

### NRNC-83B6C2C28445

**Logical resource name:** `ContainerAppLabelHistory`  
**Diagnostic:** [`specification/app/resource-manager/Microsoft.App/ContainerApps/LabelHistory.tsp:138:3`](https://github.com/Azure/azure-rest-api-specs/blob/5b9885a4607421359d9ee65968e7f632f8b7cb3d/specification/app/resource-manager/Microsoft.App/ContainerApps/LabelHistory.tsp#L138)  
**Correlation:** `matched`  
**Recommendation (add-template-resource-name):** Give the operation set containing `getLabelHistory` a distinct logical resource name such as `ContainerAppLabelHistoryResourceGroup`. Pass that name through the `LabelHistoryOps.Read` invocation using its `OverrideResourceName` argument, or add a `ResourceName` parameter to the containing interface template `ContainerAppsLabelHistory` and forward it consistently to every lifecycle/list operation for this resource.
**Implementation group:** `NRNC-GROUP-4E84E1E2172C`  
**Change safety:** `design-judgment` - The change affects a shared interface/template or resource grouping and requires review of all operations instantiated from it.

**Evidence:**

- `getLabelHistory` is a `GET` read operation at [source](https://github.com/Azure/azure-rest-api-specs/blob/5b9885a4607421359d9ee65968e7f632f8b7cb3d/specification/app/resource-manager/Microsoft.App/ContainerApps/LabelHistory.tsp#L138).
- It is instantiated from `LabelHistoryOps.Read`.
- It is declared in interface `ContainerAppsLabelHistory` at [source](https://github.com/Azure/azure-rest-api-specs/blob/5b9885a4607421359d9ee65968e7f632f8b7cb3d/specification/app/resource-manager/Microsoft.App/ContainerApps/LabelHistory.tsp#L135).
- The conflicting operation resolves to `Microsoft.App/containerApps/labelHistories`.

**Conflicting resources and operations:**

- [`Microsoft.App/containerApps/labelHistories`](https://github.com/Azure/azure-rest-api-specs/blob/5b9885a4607421359d9ee65968e7f632f8b7cb3d/specification/app/resource-manager/Microsoft.App/ContainerApps/LabelHistory.tsp#L33)
  - Scope: resource group scope
  - Resource instance path: `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.App/containerApps/{containerAppName}/labelHistories/{labelName}`
  - Operations:
    - [`deleteLabelHistory`](https://github.com/Azure/azure-rest-api-specs/blob/5b9885a4607421359d9ee65968e7f632f8b7cb3d/specification/app/resource-manager/Microsoft.App/ContainerApps/LabelHistory.tsp#L144) — `DELETE` (delete)
    - [`getLabelHistory`](https://github.com/Azure/azure-rest-api-specs/blob/5b9885a4607421359d9ee65968e7f632f8b7cb3d/specification/app/resource-manager/Microsoft.App/ContainerApps/LabelHistory.tsp#L138) — `GET` (read)
    - [`listLabelHistory`](https://github.com/Azure/azure-rest-api-specs/blob/5b9885a4607421359d9ee65968e7f632f8b7cb3d/specification/app/resource-manager/Microsoft.App/ContainerApps/LabelHistory.tsp#L150) — `GET` (list)
- [`Microsoft.App/containerApps/labelHistory`](https://github.com/Azure/azure-rest-api-specs/blob/5b9885a4607421359d9ee65968e7f632f8b7cb3d/specification/app/resource-manager/Microsoft.App/ContainerApps/LabelHistory.tsp#L15)
  - Scope: resource group scope
  - Resource instance path: `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.App/containerApps/{containerAppName}/labelHistory/{labelName}`
  - Operations:
    - [`deleteLabelHistory`](https://github.com/Azure/azure-rest-api-specs/blob/5b9885a4607421359d9ee65968e7f632f8b7cb3d/specification/app/resource-manager/Microsoft.App/ContainerApps/LabelHistory.tsp#L112) — `DELETE` (delete)
    - [`getLabelHistory`](https://github.com/Azure/azure-rest-api-specs/blob/5b9885a4607421359d9ee65968e7f632f8b7cb3d/specification/app/resource-manager/Microsoft.App/ContainerApps/LabelHistory.tsp#L106) — `GET` (read)
    - [`listLabelHistory`](https://github.com/Azure/azure-rest-api-specs/blob/5b9885a4607421359d9ee65968e7f632f8b7cb3d/specification/app/resource-manager/Microsoft.App/ContainerApps/LabelHistory.tsp#L118) — `GET` (list)
**Expected wire/API invariants:**

- Preserve every existing HTTP route and API version.
- Preserve request and response schemas, status codes, and long-running-operation behavior.
- Preserve each operation's existing HTTP verb; change only logical ARM resource naming or grouping metadata.

**Targeted validation:**

- `pnpm exec tsp compile "specification/app/resource-manager/Microsoft.App/ContainerApps/main.tsp" --no-emit`
- `node eng/tools/typespec-arm-resource-data/cmd/typespec-arm-resource-data.js --project "specification/app/resource-manager/Microsoft.App/ContainerApps" --source-ref 5b9885a4607421359d9ee65968e7f632f8b7cb3d --tool-source-commit 45c0afe6a7ea98e18f69cce8264e5927f1ef6e94 --report-directory Report_20261203_no-resource-name-conflict --timeout 300`
