# arm-resource-action-attachment details

- Spec: `specification/app/resource-manager/Microsoft.App/ContainerApps`
- Source commit: `7efda05c149aa3e70039cc4550335f58c321e763`
- Status: `succeeded-findings`
- Rule: `@azure-tools/typespec-azure-resource-manager/arm-resource-action-attachment`
- Operation correlation: `semantic-operation-identity`
- [Aggregate report](../../../../../../documentation/typespec-arm-resource-data/Report_20261214_action_attachment/README.md)
- [Machine-readable diagnostics](diagnostics.json)

## Findings

### ARAA-98239D00A36EDD30

**Operation:** [`Microsoft.App.FunctionsExtension.invokeFunctionsHost`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/app/resource-manager/Microsoft.App/ContainerApps/Revision.tsp#L140)  
**Location:** [`specification/app/resource-manager/Microsoft.App/ContainerApps/Revision.tsp:140:3`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/app/resource-manager/Microsoft.App/ContainerApps/Revision.tsp#L140)  
**HTTP:** `POST /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.App/containerApps/{containerAppName}/revisions/{revisionName}/providers/Microsoft.App/functions/{functionAppName}/invoke`  
**Diagnostic (warning, ancestor-resource-action):** The action should be attached to the appropriate resource. The operation path contains the resource segment 'functions/{functionAppName}' beyond the instance path of resource 'Revision'. Correct the path, or attach the action operation to the appropriate resource, creating intermediate resources if necessary.  
**Correlation:** `matched`  
**Recommendation (reattach-resource-action):** The action should be attached to the appropriate resource, using the last child type/{name} segment `functions/{functionAppName}` in the operation path. If the route is correct, attach the action to that child resource and register intermediate resources if necessary; if the extra segments are accidental, correct the route instead. Preserve the intended wire contract. The suggested remediation has not been validated.

**Bicep parity:** Matches the Bicep [“Action attached to an ancestor resource (extra resource segments in the route)”](https://github.com/markcowl/azure-rest-api-specs/blob/ca201401d16ab59a0049b49d113d2b6930abe6e6/Report_20261208_arm-bicep-parity/poro-gaps.md#registered-ancestor) candidate.

- Candidate: BPC-B1CB84FB38A5AADD; Bicep issue [`Microsoft.App/functions`](https://github.com/markcowl/azure-rest-api-specs/blob/ca201401d16ab59a0049b49d113d2b6930abe6e6/Report_20261208_arm-bicep-parity/specs/app__resource-manager__Microsoft.App__ContainerApps.md) — Bicep function `invoke` on `Microsoft.App/functions`: the POST exists in TypeSpec but is an action on `Microsoft.App/containerApps/revisions`.
- Bicep analysis: POST `Microsoft.App/functions/{functionAppName}/invoke` is an action on `Revision` (`Microsoft.App/containerApps/{containerAppName}/revisions/{revisionName}`), but the action path has extra segments `/providers/Microsoft.App/functions/{functionAppName}` that are not modeled as a resource.
- Owner agreement (`agrees`): The rule reports this operation, and its terminal segment `functions/{functionAppName}` names the same owner type as the Bicep issue (`Microsoft.App/functions`).
- [Source at Bicep specs commit `7008c2cc8b`](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/app/resource-manager/Microsoft.App/ContainerApps/Revision.tsp#L126)

**Evidence:**

- The semantic operation resolves to `POST /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.App/containerApps/{containerAppName}/revisions/{revisionName}/providers/Microsoft.App/functions/{functionAppName}/invoke`.
- The diagnostic names the referenced model `Revision`.
- 1 resolved resource record(s) contain the exact semantic operation.
- Current registered owner(s): `Microsoft.App/containerApps/revisions` at `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.App/containerApps/{containerAppName}/revisions/{revisionName}`.

**Correlated resource records and operations:**

- [`Microsoft.App/containerApps/revisions`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/app/resource-manager/Microsoft.App/ContainerApps/Revision.tsp#L15)
  - Scope: resource group scope
  - Resource instance path: `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.App/containerApps/{containerAppName}/revisions/{revisionName}`
  - Operations:
    - [`activateRevision`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/app/resource-manager/Microsoft.App/ContainerApps/Revision.tsp#L55) — `POST` (action)
    - [`deactivateRevision`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/app/resource-manager/Microsoft.App/ContainerApps/Revision.tsp#L69) — `POST` (action)
    - [`getRevision`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/app/resource-manager/Microsoft.App/ContainerApps/Revision.tsp#L30) — `GET` (read)
    - [`invokeFunctionsHost`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/app/resource-manager/Microsoft.App/ContainerApps/Revision.tsp#L134) — `POST` (action)
    - [`listRevisions`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/app/resource-manager/Microsoft.App/ContainerApps/Revision.tsp#L37) — `GET` (list)
    - [`restartRevision`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/app/resource-manager/Microsoft.App/ContainerApps/Revision.tsp#L83) — `POST` (action)
