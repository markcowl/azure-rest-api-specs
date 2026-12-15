# arm-resource-action-attachment details

- Spec: `specification/operationalinsights/resource-manager/Microsoft.OperationalInsights/OperationalInsights`
- Source commit: `7efda05c149aa3e70039cc4550335f58c321e763`
- Status: `succeeded-findings`
- Rule: `@azure-tools/typespec-azure-resource-manager/arm-resource-action-attachment`
- Operation correlation: `semantic-operation-identity`
- [Aggregate report](../../../../../../documentation/typespec-arm-resource-data/Report_20261214_action_attachment/README.md)
- [Machine-readable diagnostics](diagnostics.json)

## Findings

### ARAA-AB83124FDDD884D1

**Operation:** [`Microsoft.OperationalInsights.Workspaces.disable`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/operationalinsights/resource-manager/Microsoft.OperationalInsights/OperationalInsights/Workspace.tsp#L266)  
**Location:** [`specification/operationalinsights/resource-manager/Microsoft.OperationalInsights/OperationalInsights/Workspace.tsp:266:3`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/operationalinsights/resource-manager/Microsoft.OperationalInsights/OperationalInsights/Workspace.tsp#L266)  
**HTTP:** `POST /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.OperationalInsights/workspaces/{workspaceName}/intelligencePacks/{intelligencePackName}/Disable`  
**Diagnostic (warning, ancestor-resource-action):** The action should be attached to the appropriate resource. The operation path contains the resource segment 'intelligencePacks/{intelligencePackName}' beyond the instance path of resource 'Workspace'. Correct the path, or attach the action operation to the appropriate resource, creating intermediate resources if necessary.  
**Correlation:** `matched`  
**Recommendation (reattach-resource-action):** The action should be attached to the appropriate resource, using the last child type/{name} segment `intelligencePacks/{intelligencePackName}` in the operation path. If the route is correct, attach the action to that child resource and register intermediate resources if necessary; if the extra segments are accidental, correct the route instead. Preserve the intended wire contract. The suggested remediation has not been validated.

**Bicep parity:** Matches the Bicep [“Action attached to an ancestor resource (extra resource segments in the route)”](https://github.com/markcowl/azure-rest-api-specs/blob/ca201401d16ab59a0049b49d113d2b6930abe6e6/Report_20261208_arm-bicep-parity/poro-gaps.md#registered-ancestor) candidate.

- Candidate: BPC-3424B40E21FA90C3; Bicep issue [`Microsoft.OperationalInsights/workspaces/intelligencePacks`](https://github.com/markcowl/azure-rest-api-specs/blob/ca201401d16ab59a0049b49d113d2b6930abe6e6/Report_20261208_arm-bicep-parity/specs/operationalinsights__resource-manager__Microsoft.OperationalInsights__OperationalInsights.md) — Bicep function `Disable` on `Microsoft.OperationalInsights/workspaces/intelligencePacks`: the POST exists in TypeSpec but is an action on `Microsoft.OperationalInsights/workspaces`.
- Bicep analysis: POST `Microsoft.OperationalInsights/workspaces/{workspaceName}/intelligencePacks/{intelligencePackName}/Disable` is an action on `Workspace` (`Microsoft.OperationalInsights/workspaces/{workspaceName}`), but the action path has extra segments `/intelligencePacks/{intelligencePackName}` that are not modeled as a resource.
- Owner agreement (`agrees`): The rule reports this operation, and its terminal segment `intelligencePacks/{intelligencePackName}` names the same owner type as the Bicep issue (`Microsoft.OperationalInsights/workspaces/intelligencePacks`).
- [Source at Bicep specs commit `7008c2cc8b`](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/operationalinsights/resource-manager/Microsoft.OperationalInsights/OperationalInsights/Workspace.tsp#L255)

**Evidence:**

- The semantic operation resolves to `POST /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.OperationalInsights/workspaces/{workspaceName}/intelligencePacks/{intelligencePackName}/Disable`.
- The diagnostic names the referenced model `Workspace`.
- 1 resolved resource record(s) contain the exact semantic operation.
- Current registered owner(s): `Microsoft.OperationalInsights/workspaces` at `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.OperationalInsights/workspaces/{workspaceName}`.

**Correlated resource records and operations:**

- [`Microsoft.OperationalInsights/workspaces`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/operationalinsights/resource-manager/Microsoft.OperationalInsights/OperationalInsights/Workspace.tsp#L15)
  - Scope: resource group scope
  - Resource instance path: `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.OperationalInsights/workspaces/{workspaceName}`
  - Operations:
    - [`createOrUpdate`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/operationalinsights/resource-manager/Microsoft.OperationalInsights/OperationalInsights/Workspace.tsp#L168) — `PUT` (createOrUpdate)
    - [`delete`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/operationalinsights/resource-manager/Microsoft.OperationalInsights/OperationalInsights/Workspace.tsp#L194) — `DELETE` (delete)
    - [`disable`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/operationalinsights/resource-manager/Microsoft.OperationalInsights/OperationalInsights/Workspace.tsp#L256) — `POST` (action)
    - [`enable`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/operationalinsights/resource-manager/Microsoft.OperationalInsights/OperationalInsights/Workspace.tsp#L272) — `POST` (action)
    - [`failback`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/operationalinsights/resource-manager/Microsoft.OperationalInsights/OperationalInsights/Workspace.tsp#L415) — `POST` (action)
    - [`get`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/operationalinsights/resource-manager/Microsoft.OperationalInsights/OperationalInsights/Workspace.tsp#L161) — `GET` (read)
    - [`getSharedKeys`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/operationalinsights/resource-manager/Microsoft.OperationalInsights/OperationalInsights/Workspace.tsp#L327) — `POST` (action)
    - [`intelligencePacksList`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/operationalinsights/resource-manager/Microsoft.OperationalInsights/OperationalInsights/Workspace.tsp#L288) — `GET` (action)
    - [`list`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/operationalinsights/resource-manager/Microsoft.OperationalInsights/OperationalInsights/Workspace.tsp#L226) — `GET` (list)
    - [`listByResourceGroup`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/operationalinsights/resource-manager/Microsoft.OperationalInsights/OperationalInsights/Workspace.tsp#L216) — `GET` (list)
    - [`listByWorkspace`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/operationalinsights/resource-manager/Microsoft.OperationalInsights/OperationalInsights/Workspace.tsp#L236) — `GET` (action)
    - [`managementGroupsList`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/operationalinsights/resource-manager/Microsoft.OperationalInsights/OperationalInsights/Workspace.tsp#L302) — `GET` (action)
    - [`purge`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/operationalinsights/resource-manager/Microsoft.OperationalInsights/OperationalInsights/Workspace.tsp#L362) — `POST` (action)
    - [`purgeLakeData`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/operationalinsights/resource-manager/Microsoft.OperationalInsights/OperationalInsights/Workspace.tsp#L396) — `POST` (action)
    - [`regenerate`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/operationalinsights/resource-manager/Microsoft.OperationalInsights/OperationalInsights/Workspace.tsp#L340) — `POST` (action)
    - [`update`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/operationalinsights/resource-manager/Microsoft.OperationalInsights/OperationalInsights/Workspace.tsp#L186) — `PATCH` (update)
    - [`usagesList`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/operationalinsights/resource-manager/Microsoft.OperationalInsights/OperationalInsights/Workspace.tsp#L348) — `GET` (action)

### ARAA-E0877A238CE57E0B

**Operation:** [`Microsoft.OperationalInsights.Workspaces.enable`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/operationalinsights/resource-manager/Microsoft.OperationalInsights/OperationalInsights/Workspace.tsp#L282)  
**Location:** [`specification/operationalinsights/resource-manager/Microsoft.OperationalInsights/OperationalInsights/Workspace.tsp:282:3`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/operationalinsights/resource-manager/Microsoft.OperationalInsights/OperationalInsights/Workspace.tsp#L282)  
**HTTP:** `POST /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.OperationalInsights/workspaces/{workspaceName}/intelligencePacks/{intelligencePackName}/Enable`  
**Diagnostic (warning, ancestor-resource-action):** The action should be attached to the appropriate resource. The operation path contains the resource segment 'intelligencePacks/{intelligencePackName}' beyond the instance path of resource 'Workspace'. Correct the path, or attach the action operation to the appropriate resource, creating intermediate resources if necessary.  
**Correlation:** `matched`  
**Recommendation (reattach-resource-action):** The action should be attached to the appropriate resource, using the last child type/{name} segment `intelligencePacks/{intelligencePackName}` in the operation path. If the route is correct, attach the action to that child resource and register intermediate resources if necessary; if the extra segments are accidental, correct the route instead. Preserve the intended wire contract. The suggested remediation has not been validated.

**Bicep parity:** Matches the Bicep [“Action attached to an ancestor resource (extra resource segments in the route)”](https://github.com/markcowl/azure-rest-api-specs/blob/ca201401d16ab59a0049b49d113d2b6930abe6e6/Report_20261208_arm-bicep-parity/poro-gaps.md#registered-ancestor) candidate.

- Candidate: BPC-999FA16B54FA1C81; Bicep issue [`Microsoft.OperationalInsights/workspaces/intelligencePacks`](https://github.com/markcowl/azure-rest-api-specs/blob/ca201401d16ab59a0049b49d113d2b6930abe6e6/Report_20261208_arm-bicep-parity/specs/operationalinsights__resource-manager__Microsoft.OperationalInsights__OperationalInsights.md) — Bicep function `Enable` on `Microsoft.OperationalInsights/workspaces/intelligencePacks`: the POST exists in TypeSpec but is an action on `Microsoft.OperationalInsights/workspaces`.
- Bicep analysis: POST `Microsoft.OperationalInsights/workspaces/{workspaceName}/intelligencePacks/{intelligencePackName}/Enable` is an action on `Workspace` (`Microsoft.OperationalInsights/workspaces/{workspaceName}`), but the action path has extra segments `/intelligencePacks/{intelligencePackName}` that are not modeled as a resource.
- Owner agreement (`agrees`): The rule reports this operation, and its terminal segment `intelligencePacks/{intelligencePackName}` names the same owner type as the Bicep issue (`Microsoft.OperationalInsights/workspaces/intelligencePacks`).
- [Source at Bicep specs commit `7008c2cc8b`](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/operationalinsights/resource-manager/Microsoft.OperationalInsights/OperationalInsights/Workspace.tsp#L271)

**Evidence:**

- The semantic operation resolves to `POST /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.OperationalInsights/workspaces/{workspaceName}/intelligencePacks/{intelligencePackName}/Enable`.
- The diagnostic names the referenced model `Workspace`.
- 1 resolved resource record(s) contain the exact semantic operation.
- Current registered owner(s): `Microsoft.OperationalInsights/workspaces` at `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.OperationalInsights/workspaces/{workspaceName}`.

**Correlated resource records and operations:**

- [`Microsoft.OperationalInsights/workspaces`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/operationalinsights/resource-manager/Microsoft.OperationalInsights/OperationalInsights/Workspace.tsp#L15)
  - Scope: resource group scope
  - Resource instance path: `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.OperationalInsights/workspaces/{workspaceName}`
  - Operations:
    - [`createOrUpdate`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/operationalinsights/resource-manager/Microsoft.OperationalInsights/OperationalInsights/Workspace.tsp#L168) — `PUT` (createOrUpdate)
    - [`delete`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/operationalinsights/resource-manager/Microsoft.OperationalInsights/OperationalInsights/Workspace.tsp#L194) — `DELETE` (delete)
    - [`disable`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/operationalinsights/resource-manager/Microsoft.OperationalInsights/OperationalInsights/Workspace.tsp#L256) — `POST` (action)
    - [`enable`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/operationalinsights/resource-manager/Microsoft.OperationalInsights/OperationalInsights/Workspace.tsp#L272) — `POST` (action)
    - [`failback`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/operationalinsights/resource-manager/Microsoft.OperationalInsights/OperationalInsights/Workspace.tsp#L415) — `POST` (action)
    - [`get`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/operationalinsights/resource-manager/Microsoft.OperationalInsights/OperationalInsights/Workspace.tsp#L161) — `GET` (read)
    - [`getSharedKeys`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/operationalinsights/resource-manager/Microsoft.OperationalInsights/OperationalInsights/Workspace.tsp#L327) — `POST` (action)
    - [`intelligencePacksList`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/operationalinsights/resource-manager/Microsoft.OperationalInsights/OperationalInsights/Workspace.tsp#L288) — `GET` (action)
    - [`list`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/operationalinsights/resource-manager/Microsoft.OperationalInsights/OperationalInsights/Workspace.tsp#L226) — `GET` (list)
    - [`listByResourceGroup`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/operationalinsights/resource-manager/Microsoft.OperationalInsights/OperationalInsights/Workspace.tsp#L216) — `GET` (list)
    - [`listByWorkspace`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/operationalinsights/resource-manager/Microsoft.OperationalInsights/OperationalInsights/Workspace.tsp#L236) — `GET` (action)
    - [`managementGroupsList`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/operationalinsights/resource-manager/Microsoft.OperationalInsights/OperationalInsights/Workspace.tsp#L302) — `GET` (action)
    - [`purge`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/operationalinsights/resource-manager/Microsoft.OperationalInsights/OperationalInsights/Workspace.tsp#L362) — `POST` (action)
    - [`purgeLakeData`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/operationalinsights/resource-manager/Microsoft.OperationalInsights/OperationalInsights/Workspace.tsp#L396) — `POST` (action)
    - [`regenerate`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/operationalinsights/resource-manager/Microsoft.OperationalInsights/OperationalInsights/Workspace.tsp#L340) — `POST` (action)
    - [`update`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/operationalinsights/resource-manager/Microsoft.OperationalInsights/OperationalInsights/Workspace.tsp#L186) — `PATCH` (update)
    - [`usagesList`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/operationalinsights/resource-manager/Microsoft.OperationalInsights/OperationalInsights/Workspace.tsp#L348) — `GET` (action)
