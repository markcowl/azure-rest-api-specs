# arm-resource-action-attachment details

- Spec: `specification/providerhub/resource-manager/Microsoft.ProviderHub/ProviderHub`
- Source commit: `7efda05c149aa3e70039cc4550335f58c321e763`
- Status: `succeeded-findings`
- Rule: `@azure-tools/typespec-azure-resource-manager/arm-resource-action-attachment`
- Operation correlation: `semantic-operation-identity`
- [Aggregate report](../../../../../../documentation/typespec-arm-resource-data/Report_20261214_action_attachment/README.md)
- [Machine-readable diagnostics](diagnostics.json)

## Findings

### ARAA-A82AE41B4A804D71

**Operation:** [`Microsoft.ProviderHub.ProviderRegistrations.deleteResources`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/providerhub/resource-manager/Microsoft.ProviderHub/ProviderHub/ProviderRegistration.tsp#L101)  
**Location:** [`specification/providerhub/resource-manager/Microsoft.ProviderHub/ProviderHub/ProviderRegistration.tsp:101:3`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/providerhub/resource-manager/Microsoft.ProviderHub/ProviderHub/ProviderRegistration.tsp#L101)  
**HTTP:** `POST /subscriptions/{subscriptionId}/providers/Microsoft.ProviderHub/providerRegistrations/{providerNamespace}/resourceActions/{resourceActionName}/deleteResources`  
**Diagnostic (warning, ancestor-resource-action):** The action should be attached to the appropriate resource. The operation path contains the resource segment 'resourceActions/{resourceActionName}' beyond the instance path of resource 'ProviderRegistration'. Correct the path, or attach the action operation to the appropriate resource, creating intermediate resources if necessary.  
**Correlation:** `matched`  
**Recommendation (reattach-resource-action):** The action should be attached to the appropriate resource, using the last child type/{name} segment `resourceActions/{resourceActionName}` in the operation path. If the route is correct, attach the action to that child resource and register intermediate resources if necessary; if the extra segments are accidental, correct the route instead. Preserve the intended wire contract. The suggested remediation has not been validated.

**Bicep parity:** Matches the Bicep [“Action attached to an ancestor resource (extra resource segments in the route)”](https://github.com/markcowl/azure-rest-api-specs/blob/ca201401d16ab59a0049b49d113d2b6930abe6e6/Report_20261208_arm-bicep-parity/poro-gaps.md#registered-ancestor) candidate.

- Candidate: BPC-7ED6F1CD4F0A3FAE; Bicep issue [`Microsoft.ProviderHub/providerRegistrations/resourceActions`](https://github.com/markcowl/azure-rest-api-specs/blob/ca201401d16ab59a0049b49d113d2b6930abe6e6/Report_20261208_arm-bicep-parity/specs/providerhub__resource-manager__Microsoft.ProviderHub__ProviderHub.md) — Bicep function `deleteResources` on `Microsoft.ProviderHub/providerRegistrations/resourceActions`: the POST exists in TypeSpec but is an action on `Microsoft.ProviderHub/providerRegistrations`.
- Bicep analysis: POST `Microsoft.ProviderHub/providerRegistrations/{providerNamespace}/resourceActions/{resourceActionName}/deleteResources` is an action on `ProviderRegistration` (`Microsoft.ProviderHub/providerRegistrations/{providerNamespace}`), but the action path has extra segments `/resourceActions/{resourceActionName}` that are not modeled as a resource.
- Owner agreement (`agrees`): The rule reports this operation, and its terminal segment `resourceActions/{resourceActionName}` names the same owner type as the Bicep issue (`Microsoft.ProviderHub/providerRegistrations/resourceActions`).
- [Source at Bicep specs commit `7008c2cc8b`](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/providerhub/resource-manager/Microsoft.ProviderHub/ProviderHub/ProviderRegistration.tsp#L98)

**Evidence:**

- The semantic operation resolves to `POST /subscriptions/{subscriptionId}/providers/Microsoft.ProviderHub/providerRegistrations/{providerNamespace}/resourceActions/{resourceActionName}/deleteResources`.
- The diagnostic names the referenced model `ProviderRegistration`.
- 1 resolved resource record(s) contain the exact semantic operation.
- Current registered owner(s): `Microsoft.ProviderHub/providerRegistrations` at `/subscriptions/{subscriptionId}/providers/Microsoft.ProviderHub/providerRegistrations/{providerNamespace}`.

**Correlated resource records and operations:**

- [`Microsoft.ProviderHub/providerRegistrations`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/providerhub/resource-manager/Microsoft.ProviderHub/ProviderHub/ProviderRegistration.tsp#L14)
  - Scope: subscription scope
  - Resource instance path: `/subscriptions/{subscriptionId}/providers/Microsoft.ProviderHub/providerRegistrations/{providerNamespace}`
  - Operations:
    - [`checkinManifest`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/providerhub/resource-manager/Microsoft.ProviderHub/ProviderHub/ProviderRegistration.tsp#L77) — `POST` (action)
    - [`createOrUpdate`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/providerhub/resource-manager/Microsoft.ProviderHub/ProviderHub/ProviderRegistration.tsp#L41) — `PUT` (createOrUpdate)
    - [`delete`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/providerhub/resource-manager/Microsoft.ProviderHub/ProviderHub/ProviderRegistration.tsp#L49) — `DELETE` (delete)
    - [`deleteResources`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/providerhub/resource-manager/Microsoft.ProviderHub/ProviderHub/ProviderRegistration.tsp#L98) — `POST` (action)
    - [`generateManifest`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/providerhub/resource-manager/Microsoft.ProviderHub/ProviderHub/ProviderRegistration.tsp#L66) — `POST` (action)
    - [`generateOperations`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/providerhub/resource-manager/Microsoft.ProviderHub/ProviderHub/ProviderRegistration.tsp#L88) — `POST` (action)
    - [`get`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/providerhub/resource-manager/Microsoft.ProviderHub/ProviderHub/ProviderRegistration.tsp#L33) — `GET` (read)
    - [`list`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/providerhub/resource-manager/Microsoft.ProviderHub/ProviderHub/ProviderRegistration.tsp#L57) — `GET` (list)
