# arm-resource-action-attachment details

- Spec: `specification/security/resource-manager/Microsoft.Security/Security/DefenderForStorageAPI`
- Source commit: `7efda05c149aa3e70039cc4550335f58c321e763`
- Status: `succeeded-findings`
- Rule: `@azure-tools/typespec-azure-resource-manager/arm-resource-action-attachment`
- Operation correlation: `semantic-operation-identity`
- [Aggregate report](../../../../../../../documentation/typespec-arm-resource-data/Report_20261214_action_attachment/README.md)
- [Machine-readable diagnostics](diagnostics.json)

## Findings

### ARAA-527FEE0F0EC65DF1

**Operation:** [`DefenderForStorageAPI.DefenderForStorageSettings.cancelMalwareScan`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/security/resource-manager/Microsoft.Security/Security/DefenderForStorageAPI/DefenderForStorageSetting.tsp#L156)  
**Location:** [`specification/security/resource-manager/Microsoft.Security/Security/DefenderForStorageAPI/DefenderForStorageSetting.tsp:156:3`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/security/resource-manager/Microsoft.Security/Security/DefenderForStorageAPI/DefenderForStorageSetting.tsp#L156)  
**HTTP:** `POST /{resourceId}/providers/Microsoft.Security/defenderForStorageSettings/{settingName}/malwareScans/{scanId}/cancelMalwareScan`  
**Diagnostic (warning, ancestor-resource-action):** The action should be attached to the appropriate resource. The operation path contains the resource segment 'malwareScans/{scanId}' beyond the instance path of resource 'DefenderForStorageSetting'. Correct the path, or attach the action operation to the appropriate resource, creating intermediate resources if necessary.  
**Correlation:** `matched`  
**Recommendation (reattach-resource-action):** The action should be attached to the appropriate resource, using the last child type/{name} segment `malwareScans/{scanId}` in the operation path. If the route is correct, attach the action to that child resource and register intermediate resources if necessary; if the extra segments are accidental, correct the route instead. Preserve the intended wire contract. The suggested remediation has not been validated.

**Bicep parity:** Matches the Bicep [“Action attached to an ancestor resource (extra resource segments in the route)”](https://github.com/markcowl/azure-rest-api-specs/blob/ca201401d16ab59a0049b49d113d2b6930abe6e6/Report_20261208_arm-bicep-parity/poro-gaps.md#registered-ancestor) candidate.

- Candidate: BPC-CD0CE5FEFD08A049; Bicep issue [`Microsoft.Security/defenderForStorageSettings/malwareScans`](https://github.com/markcowl/azure-rest-api-specs/blob/ca201401d16ab59a0049b49d113d2b6930abe6e6/Report_20261208_arm-bicep-parity/specs/security__resource-manager__Microsoft.Security__Security__DefenderForStorageAPI.md) — Bicep function `cancelMalwareScan` on `Microsoft.Security/defenderForStorageSettings/malwareScans`: the POST exists in TypeSpec but is an action on `Microsoft.Security/defenderForStorageSettings`. `Microsoft.Security/defenderForStorageSettings/malwareScans` is a resource in Bicep and in TypeSpec, so the action is on the wrong resource.
- Bicep analysis: POST `Microsoft.Security/defenderForStorageSettings/{settingName}/malwareScans/{scanId}/cancelMalwareScan` is an action on `DefenderForStorageSetting` (`Microsoft.Security/defenderForStorageSettings/{settingName}`), but the action path has extra segments `/malwareScans/{scanId}` that are not modeled as a resource.
- Owner agreement (`agrees`): The rule reports this operation, and its terminal segment `malwareScans/{scanId}` names the same owner type as the Bicep issue (`Microsoft.Security/defenderForStorageSettings/malwareScans`).
- [Source at Bicep specs commit `7008c2cc8b`](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/security/resource-manager/Microsoft.Security/Security/DefenderForStorageAPI/DefenderForStorageSetting.tsp#L144)

**Evidence:**

- The semantic operation resolves to `POST /{resourceId}/providers/Microsoft.Security/defenderForStorageSettings/{settingName}/malwareScans/{scanId}/cancelMalwareScan`.
- The diagnostic names the referenced model `DefenderForStorageSetting`.
- 1 resolved resource record(s) contain the exact semantic operation.
- Current registered owner(s): `Microsoft.Security/defenderForStorageSettings` at `/{resourceId}/providers/Microsoft.Security/defenderForStorageSettings/{settingName}`.

**Correlated resource records and operations:**

- [`Microsoft.Security/defenderForStorageSettings`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/security/resource-manager/Microsoft.Security/Security/DefenderForStorageAPI/DefenderForStorageSetting.tsp#L17)
  - Scope: tenant or provider scope
  - Resource instance path: `/{resourceId}/providers/Microsoft.Security/defenderForStorageSettings/{settingName}`
  - Operations:
    - [`cancelMalwareScan`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/security/resource-manager/Microsoft.Security/Security/DefenderForStorageAPI/DefenderForStorageSetting.tsp#L147) — `POST` (action)
    - [`create`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/security/resource-manager/Microsoft.Security/Security/DefenderForStorageAPI/DefenderForStorageSetting.tsp#L126) — `PUT` (createOrUpdate)
    - [`get`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/security/resource-manager/Microsoft.Security/Security/DefenderForStorageAPI/DefenderForStorageSetting.tsp#L117) — `GET` (read)
    - [`list`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/security/resource-manager/Microsoft.Security/Security/DefenderForStorageAPI/DefenderForStorageSetting.tsp#L136) — `GET` (list)
    - [`startMalwareScan`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/security/resource-manager/Microsoft.Security/Security/DefenderForStorageAPI/DefenderForStorageSetting.tsp#L163) — `POST` (action)
