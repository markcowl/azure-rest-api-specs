# no-resource-name-conflict details

- Spec: `specification/security/resource-manager/Microsoft.Security/Security/AlertsAPI`
- Source commit: `5b9885a4607421359d9ee65968e7f632f8b7cb3d`
- [Aggregate report](../../../../../../../documentation/typespec-arm-resource-data/Report_20261203_no-resource-name-conflict/README.md)
- [Machine-readable diagnostics](diagnostics.json)

## Conflicts

### NRNC-92DE63B71BEA

**Logical resource name:** `LocationsAlerts`  
**Diagnostic:** [`specification/security/resource-manager/Microsoft.Security/Security/AlertsAPI/Alert.tsp:144:3`](https://github.com/Azure/azure-rest-api-specs/blob/5b9885a4607421359d9ee65968e7f632f8b7cb3d/specification/security/resource-manager/Microsoft.Security/Security/AlertsAPI/Alert.tsp#L144)  
**Correlation:** `matched`  
**Recommendation (add-template-resource-name):** Give the operation set containing `getResourceGroupLevel` a distinct logical resource name such as `LocationsAlertsResourceGroup`. Pass that name through the `AlertOperationGroupOps.Read` invocation using its `OverrideResourceName` argument, or add a `ResourceName` parameter to the containing interface template `AlertOperationGroup` and forward it consistently to every lifecycle/list operation for this resource.
**Implementation group:** `NRNC-GROUP-554DB645731D`  
**Change safety:** `design-judgment` - The change affects a shared interface/template or resource grouping and requires review of all operations instantiated from it.

**Evidence:**

- `getResourceGroupLevel` is a `GET` read operation at [source](https://github.com/Azure/azure-rest-api-specs/blob/5b9885a4607421359d9ee65968e7f632f8b7cb3d/specification/security/resource-manager/Microsoft.Security/Security/AlertsAPI/Alert.tsp#L144).
- It is instantiated from `AlertOperationGroupOps.Read`.
- It is declared in interface `AlertOperationGroup` at [source](https://github.com/Azure/azure-rest-api-specs/blob/5b9885a4607421359d9ee65968e7f632f8b7cb3d/specification/security/resource-manager/Microsoft.Security/Security/AlertsAPI/Alert.tsp#L142).
- The conflicting operation resolves to `Microsoft.Security/locations/alerts`.

**Conflicting resources and operations:**

- [`Microsoft.Security/locations/alerts`](https://github.com/Azure/azure-rest-api-specs/blob/5b9885a4607421359d9ee65968e7f632f8b7cb3d/specification/security/resource-manager/Microsoft.Security/Security/AlertsAPI/Alert.tsp#L15)
  - Scope: subscription scope
  - Resource instance path: `/subscriptions/{subscriptionId}/providers/Microsoft.Security/locations/{ascLocation}/alerts/{alertName}`
  - Operations:
    - [`getSubscriptionLevel`](https://github.com/Azure/azure-rest-api-specs/blob/5b9885a4607421359d9ee65968e7f632f8b7cb3d/specification/security/resource-manager/Microsoft.Security/Security/AlertsAPI/Alert.tsp#L56) — `GET` (read)
    - [`listSubscriptionLevelByRegion`](https://github.com/Azure/azure-rest-api-specs/blob/5b9885a4607421359d9ee65968e7f632f8b7cb3d/specification/security/resource-manager/Microsoft.Security/Security/AlertsAPI/Alert.tsp#L62) — `GET` (list)
    - [`updateSubscriptionLevelStateToActivate`](https://github.com/Azure/azure-rest-api-specs/blob/5b9885a4607421359d9ee65968e7f632f8b7cb3d/specification/security/resource-manager/Microsoft.Security/Security/AlertsAPI/Alert.tsp#L96) — `POST` (action)
    - [`updateSubscriptionLevelStateToDismiss`](https://github.com/Azure/azure-rest-api-specs/blob/5b9885a4607421359d9ee65968e7f632f8b7cb3d/specification/security/resource-manager/Microsoft.Security/Security/AlertsAPI/Alert.tsp#L72) — `POST` (action)
    - [`updateSubscriptionLevelStateToInProgress`](https://github.com/Azure/azure-rest-api-specs/blob/5b9885a4607421359d9ee65968e7f632f8b7cb3d/specification/security/resource-manager/Microsoft.Security/Security/AlertsAPI/Alert.tsp#L108) — `POST` (action)
    - [`updateSubscriptionLevelStateToResolve`](https://github.com/Azure/azure-rest-api-specs/blob/5b9885a4607421359d9ee65968e7f632f8b7cb3d/specification/security/resource-manager/Microsoft.Security/Security/AlertsAPI/Alert.tsp#L84) — `POST` (action)
- [`Microsoft.Security/locations/alerts`](https://github.com/Azure/azure-rest-api-specs/blob/5b9885a4607421359d9ee65968e7f632f8b7cb3d/specification/security/resource-manager/Microsoft.Security/Security/AlertsAPI/Alert.tsp#L15)
  - Scope: resource group scope
  - Resource instance path: `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Security/locations/{ascLocation}/alerts/{alertName}`
  - Operations:
    - [`getResourceGroupLevel`](https://github.com/Azure/azure-rest-api-specs/blob/5b9885a4607421359d9ee65968e7f632f8b7cb3d/specification/security/resource-manager/Microsoft.Security/Security/AlertsAPI/Alert.tsp#L144) — `GET` (read)
    - [`listResourceGroupLevelByRegion`](https://github.com/Azure/azure-rest-api-specs/blob/5b9885a4607421359d9ee65968e7f632f8b7cb3d/specification/security/resource-manager/Microsoft.Security/Security/AlertsAPI/Alert.tsp#L153) — `GET` (list)
    - [`updateResourceGroupLevelStateToActivate`](https://github.com/Azure/azure-rest-api-specs/blob/5b9885a4607421359d9ee65968e7f632f8b7cb3d/specification/security/resource-manager/Microsoft.Security/Security/AlertsAPI/Alert.tsp#L186) — `POST` (action)
    - [`updateResourceGroupLevelStateToDismiss`](https://github.com/Azure/azure-rest-api-specs/blob/5b9885a4607421359d9ee65968e7f632f8b7cb3d/specification/security/resource-manager/Microsoft.Security/Security/AlertsAPI/Alert.tsp#L174) — `POST` (action)
    - [`updateResourceGroupLevelStateToInProgress`](https://github.com/Azure/azure-rest-api-specs/blob/5b9885a4607421359d9ee65968e7f632f8b7cb3d/specification/security/resource-manager/Microsoft.Security/Security/AlertsAPI/Alert.tsp#L198) — `POST` (action)
    - [`updateResourceGroupLevelStateToResolve`](https://github.com/Azure/azure-rest-api-specs/blob/5b9885a4607421359d9ee65968e7f632f8b7cb3d/specification/security/resource-manager/Microsoft.Security/Security/AlertsAPI/Alert.tsp#L162) — `POST` (action)
**Expected wire/API invariants:**

- Preserve every existing HTTP route and API version.
- Preserve request and response schemas, status codes, and long-running-operation behavior.
- Preserve each operation's existing HTTP verb; change only logical ARM resource naming or grouping metadata.

**Targeted validation:**

- `pnpm exec tsp compile "specification/security/resource-manager/Microsoft.Security/Security/AlertsAPI/main.tsp" --no-emit`
- `node eng/tools/typespec-arm-resource-data/cmd/typespec-arm-resource-data.js --project "specification/security/resource-manager/Microsoft.Security/Security/AlertsAPI" --source-ref 5b9885a4607421359d9ee65968e7f632f8b7cb3d --tool-source-commit 45c0afe6a7ea98e18f69cce8264e5927f1ef6e94 --report-directory Report_20261203_no-resource-name-conflict --timeout 300`
