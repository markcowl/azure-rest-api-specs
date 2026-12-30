# no-resource-name-conflict details

- Spec: `specification/security/resource-manager/Microsoft.Security/Security/AlertsAPI`
- Source commit: `8d01d9039a4cdac41a988fadce162e867e461248`
- Status: `succeeded-findings`
- Rule: `@azure-tools/typespec-azure-resource-manager/no-resource-name-conflict`
- Operation correlation: `logical-name-and-path`
- [Aggregate report](../../../../../../../documentation/typespec-arm-resource-data/Report_20261230_no-resource-name-conflict-main/README.md)
- [Machine-readable diagnostics](diagnostics.json)

## Conflicts

### NRNC-181E1E42E510

**Logical resource name:** `LocationsAlerts`  
**Diagnostic:** [`specification/security/resource-manager/Microsoft.Security/Security/AlertsAPI/Alert.tsp:150:3`](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/security/resource-manager/Microsoft.Security/Security/AlertsAPI/Alert.tsp#L150)  
**Correlation:** `matched`  
**Recommendation (add-template-resource-name):** Give the operation set containing `getResourceGroupLevel` a distinct logical resource name such as `LocationsAlertsResourceGroup`. Pass that name through the `AlertOperationGroupOps.Read` invocation using its `OverrideResourceName` argument, or add a `ResourceName` parameter to the containing interface template `AlertOperationGroup` and forward it consistently to every lifecycle/list operation for this resource.

**Evidence:**

- `getResourceGroupLevel` is a `GET` read operation at [source](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/security/resource-manager/Microsoft.Security/Security/AlertsAPI/Alert.tsp#L150).
- It is instantiated from `AlertOperationGroupOps.Read`.
- It is declared in interface `AlertOperationGroup` at [source](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/security/resource-manager/Microsoft.Security/Security/AlertsAPI/Alert.tsp#L148).
- The conflicting operation resolves to `Microsoft.Security/locations/alerts`.

**Conflicting resources and operations:**

- [`Microsoft.Security/locations/alerts`](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/security/resource-manager/Microsoft.Security/Security/AlertsAPI/Alert.tsp#L15)
  - Scope: subscription scope
  - Resource instance path: `/subscriptions/{subscriptionId}/providers/Microsoft.Security/locations/{ascLocation}/alerts/{alertName}`
  - Operations:
    - [`getSubscriptionLevel`](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/security/resource-manager/Microsoft.Security/Security/AlertsAPI/Alert.tsp#L56) — `GET` (read)
    - [`listSubscriptionLevelByRegion`](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/security/resource-manager/Microsoft.Security/Security/AlertsAPI/Alert.tsp#L63) — `GET` (list)
    - [`updateSubscriptionLevelStateToActivate`](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/security/resource-manager/Microsoft.Security/Security/AlertsAPI/Alert.tsp#L100) — `POST` (action)
    - [`updateSubscriptionLevelStateToDismiss`](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/security/resource-manager/Microsoft.Security/Security/AlertsAPI/Alert.tsp#L74) — `POST` (action)
    - [`updateSubscriptionLevelStateToInProgress`](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/security/resource-manager/Microsoft.Security/Security/AlertsAPI/Alert.tsp#L113) — `POST` (action)
    - [`updateSubscriptionLevelStateToResolve`](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/security/resource-manager/Microsoft.Security/Security/AlertsAPI/Alert.tsp#L87) — `POST` (action)
- [`Microsoft.Security/locations/alerts`](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/security/resource-manager/Microsoft.Security/Security/AlertsAPI/Alert.tsp#L15)
  - Scope: resource group scope
  - Resource instance path: `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Security/locations/{ascLocation}/alerts/{alertName}`
  - Operations:
    - [`getResourceGroupLevel`](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/security/resource-manager/Microsoft.Security/Security/AlertsAPI/Alert.tsp#L150) — `GET` (read)
    - [`listResourceGroupLevelByRegion`](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/security/resource-manager/Microsoft.Security/Security/AlertsAPI/Alert.tsp#L160) — `GET` (list)
    - [`updateResourceGroupLevelStateToActivate`](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/security/resource-manager/Microsoft.Security/Security/AlertsAPI/Alert.tsp#L195) — `POST` (action)
    - [`updateResourceGroupLevelStateToDismiss`](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/security/resource-manager/Microsoft.Security/Security/AlertsAPI/Alert.tsp#L182) — `POST` (action)
    - [`updateResourceGroupLevelStateToInProgress`](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/security/resource-manager/Microsoft.Security/Security/AlertsAPI/Alert.tsp#L208) — `POST` (action)
    - [`updateResourceGroupLevelStateToResolve`](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/security/resource-manager/Microsoft.Security/Security/AlertsAPI/Alert.tsp#L169) — `POST` (action)
