# arm-resource-action-attachment details

- Spec: `specification/devtestlabs/resource-manager/Microsoft.DevTestLab/DevTestLabs`
- Source commit: `7efda05c149aa3e70039cc4550335f58c321e763`
- Status: `succeeded-findings`
- Rule: `@azure-tools/typespec-azure-resource-manager/arm-resource-action-attachment`
- Operation correlation: `semantic-operation-identity`
- [Aggregate report](../../../../../../documentation/typespec-arm-resource-data/Report_20261214_action_attachment/README.md)
- [Machine-readable diagnostics](diagnostics.json)

## Findings

### ARAA-6FB340A2AD083519

**Operation:** [`Microsoft.DevTestLab.PolicySets.evaluatePolicies`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/devtestlabs/resource-manager/Microsoft.DevTestLab/DevTestLabs/PolicySet.tsp#L50)  
**Location:** [`specification/devtestlabs/resource-manager/Microsoft.DevTestLab/DevTestLabs/PolicySet.tsp:50:3`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/devtestlabs/resource-manager/Microsoft.DevTestLab/DevTestLabs/PolicySet.tsp#L50)  
**HTTP:** `POST /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DevTestLab/labs/{labName}/policysets/{name}/evaluatePolicies`  
**Diagnostic (warning, ancestor-resource-action):** The action should be attached to the appropriate resource. The operation path contains the resource segment 'policysets/{name}' beyond the instance path of resource 'Lab'. Correct the path, or attach the action operation to the appropriate resource, creating intermediate resources if necessary.  
**Correlation:** `matched`  
**Recommendation (reattach-resource-action):** The action should be attached to the appropriate resource, using the last child type/{name} segment `policysets/{name}` in the operation path. If the route is correct, attach the action to that child resource and register intermediate resources if necessary; if the extra segments are accidental, correct the route instead. Preserve the intended wire contract. The suggested remediation has not been validated.

**Bicep parity:** Matches the Bicep [“Action attached to an ancestor resource (extra resource segments in the route)”](https://github.com/markcowl/azure-rest-api-specs/blob/ca201401d16ab59a0049b49d113d2b6930abe6e6/Report_20261208_arm-bicep-parity/poro-gaps.md#registered-ancestor) candidate.

- Candidate: BPC-792EB77EE7EE328E; Bicep issue [`Microsoft.DevTestLab/labs/policysets`](https://github.com/markcowl/azure-rest-api-specs/blob/ca201401d16ab59a0049b49d113d2b6930abe6e6/Report_20261208_arm-bicep-parity/specs/devtestlabs__resource-manager__Microsoft.DevTestLab__DevTestLabs.md) — Bicep function `evaluatePolicies` on `Microsoft.DevTestLab/labs/policysets`: the POST exists in TypeSpec but is an action on `Microsoft.DevTestLab/labs`.
- Bicep analysis: POST `Microsoft.DevTestLab/labs/{labName}/policysets/{name}/evaluatePolicies` is an action on `Lab` (`Microsoft.DevTestLab/labs/{name}`), but the action path has extra segments `/policysets/{name}` that are not modeled as a resource.
- Owner agreement (`agrees`): The rule reports this operation, and its terminal segment `policysets/{name}` names the same owner type as the Bicep issue (`Microsoft.DevTestLab/labs/policysets`).
- [Source at Bicep specs commit `7008c2cc8b`](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/devtestlabs/resource-manager/Microsoft.DevTestLab/DevTestLabs/PolicySet.tsp#L47)

**Evidence:**

- The semantic operation resolves to `POST /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DevTestLab/labs/{labName}/policysets/{name}/evaluatePolicies`.
- The diagnostic names the referenced model `Lab`.
- 1 resolved resource record(s) contain the exact semantic operation.
- Current registered owner(s): `Microsoft.DevTestLab/labs` at `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DevTestLab/labs/{labName}`.

**Correlated resource records and operations:**

- [`Microsoft.DevTestLab/labs`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/devtestlabs/resource-manager/Microsoft.DevTestLab/DevTestLabs/Lab.tsp#L13)
  - Scope: resource group scope
  - Resource instance path: `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DevTestLab/labs/{labName}`
  - Operations:
    - [`claimAnyVm`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/devtestlabs/resource-manager/Microsoft.DevTestLab/DevTestLabs/Lab.tsp#L144) — `POST` (action)
    - [`createEnvironment`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/devtestlabs/resource-manager/Microsoft.DevTestLab/DevTestLabs/Lab.tsp#L157) — `POST` (action)
    - [`createOrUpdate`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/devtestlabs/resource-manager/Microsoft.DevTestLab/DevTestLabs/Lab.tsp#L50) — `PUT` (createOrUpdate)
    - [`delete`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/devtestlabs/resource-manager/Microsoft.DevTestLab/DevTestLabs/Lab.tsp#L66) — `DELETE` (delete)
    - [`evaluatePolicies`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/devtestlabs/resource-manager/Microsoft.DevTestLab/DevTestLabs/PolicySet.tsp#L47) — `POST` (action)
    - [`exportResourceUsage`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/devtestlabs/resource-manager/Microsoft.DevTestLab/DevTestLabs/Lab.tsp#L170) — `POST` (action)
    - [`generateUploadUri`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/devtestlabs/resource-manager/Microsoft.DevTestLab/DevTestLabs/Lab.tsp#L183) — `POST` (action)
    - [`get`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/devtestlabs/resource-manager/Microsoft.DevTestLab/DevTestLabs/Lab.tsp#L35) — `GET` (read)
    - [`importVirtualMachine`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/devtestlabs/resource-manager/Microsoft.DevTestLab/DevTestLabs/Lab.tsp#L192) — `POST` (action)
    - [`listByResourceGroup`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/devtestlabs/resource-manager/Microsoft.DevTestLab/DevTestLabs/Lab.tsp#L78) — `GET` (list)
    - [`listBySubscription`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/devtestlabs/resource-manager/Microsoft.DevTestLab/DevTestLabs/Lab.tsp#L111) — `GET` (list)
    - [`listVhds`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/devtestlabs/resource-manager/Microsoft.DevTestLab/DevTestLabs/Lab.tsp#L205) — `POST` (action)
    - [`update`](https://github.com/Azure/azure-rest-api-specs/blob/7efda05c149aa3e70039cc4550335f58c321e763/specification/devtestlabs/resource-manager/Microsoft.DevTestLab/DevTestLabs/Lab.tsp#L59) — `PATCH` (update)
