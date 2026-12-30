# no-resource-name-conflict details

- Spec: `specification/policyinsights/resource-manager/Microsoft.PolicyInsights/PolicyInsights/PolicyInsightsApi`
- Source commit: `64f63169796b004ff32d546e12649097967dc565`
- Status: `succeeded-findings`
- Rule: `@azure-tools/typespec-azure-resource-manager/no-resource-name-conflict`
- Operation correlation: `logical-name-and-path`
- [Aggregate report](../../../../../../../documentation/typespec-arm-resource-data/Report_20261230_no-resource-name-conflict-rpsaas/README.md)
- [Machine-readable diagnostics](diagnostics.json)

## Conflicts

### NRNC-62D402899987

**Logical resource name:** `PolicyAttestation`  
**Diagnostic:** [`specification/policyinsights/resource-manager/Microsoft.PolicyInsights/PolicyInsights/PolicyInsightsApi/Attestation.tsp:89:3`](https://github.com/Azure/azure-rest-api-specs-pr/blob/64f63169796b004ff32d546e12649097967dc565/specification/policyinsights/resource-manager/Microsoft.PolicyInsights/PolicyInsights/PolicyInsightsApi/Attestation.tsp#L89)  
**Correlation:** `matched`  
**Recommendation (add-template-resource-name):** Give the operation set containing `getAtSubscription` a distinct logical resource name such as `PolicyAttestationSubscription`. Pass that name through the `AttestationSubscriptionOps.Read` invocation using its `OverrideResourceName` argument, or add a `ResourceName` parameter to the containing interface template `Attestations` and forward it consistently to every lifecycle/list operation for this resource.

**Evidence:**

- `getAtSubscription` is a `GET` read operation at [source](https://github.com/Azure/azure-rest-api-specs-pr/blob/64f63169796b004ff32d546e12649097967dc565/specification/policyinsights/resource-manager/Microsoft.PolicyInsights/PolicyInsights/PolicyInsightsApi/Attestation.tsp#L89).
- It is instantiated from `AttestationSubscriptionOps.Read`.
- It is declared in interface `Attestations` at [source](https://github.com/Azure/azure-rest-api-specs-pr/blob/64f63169796b004ff32d546e12649097967dc565/specification/policyinsights/resource-manager/Microsoft.PolicyInsights/PolicyInsights/PolicyInsightsApi/Attestation.tsp#L87).
- The conflicting operation resolves to `Microsoft.PolicyInsights/attestations`.

**Conflicting resources and operations:**

- [`Microsoft.PolicyInsights/attestations`](https://github.com/Azure/azure-rest-api-specs-pr/blob/64f63169796b004ff32d546e12649097967dc565/specification/policyinsights/resource-manager/Microsoft.PolicyInsights/PolicyInsights/PolicyInsightsApi/Attestation.tsp#L10)
  - Scope: tenant or provider scope
  - Resource instance path: `/{resourceId}/providers/Microsoft.PolicyInsights/attestations/{attestationName}`
  - Operations:
    - [`createOrUpdateAtResource`](https://github.com/Azure/azure-rest-api-specs-pr/blob/64f63169796b004ff32d546e12649097967dc565/specification/policyinsights/resource-manager/Microsoft.PolicyInsights/PolicyInsights/PolicyInsightsApi/Attestation.tsp#L208) — `PUT` (createOrUpdate)
    - [`deleteAtResource`](https://github.com/Azure/azure-rest-api-specs-pr/blob/64f63169796b004ff32d546e12649097967dc565/specification/policyinsights/resource-manager/Microsoft.PolicyInsights/PolicyInsights/PolicyInsightsApi/Attestation.tsp#L223) — `DELETE` (delete)
    - [`getAtResource`](https://github.com/Azure/azure-rest-api-specs-pr/blob/64f63169796b004ff32d546e12649097967dc565/specification/policyinsights/resource-manager/Microsoft.PolicyInsights/PolicyInsights/PolicyInsightsApi/Attestation.tsp#L199) — `GET` (read)
    - [`listForResource`](https://github.com/Azure/azure-rest-api-specs-pr/blob/64f63169796b004ff32d546e12649097967dc565/specification/policyinsights/resource-manager/Microsoft.PolicyInsights/PolicyInsights/PolicyInsightsApi/Attestation.tsp#L236) — `GET` (list)
    - [`listForResourceGroup`](https://github.com/Azure/azure-rest-api-specs-pr/blob/64f63169796b004ff32d546e12649097967dc565/specification/policyinsights/resource-manager/Microsoft.PolicyInsights/PolicyInsights/PolicyInsightsApi/Attestation.tsp#L173) — `GET` (list)
    - [`listForSubscription`](https://github.com/Azure/azure-rest-api-specs-pr/blob/64f63169796b004ff32d546e12649097967dc565/specification/policyinsights/resource-manager/Microsoft.PolicyInsights/PolicyInsights/PolicyInsightsApi/Attestation.tsp#L118) — `GET` (list)
- [`Microsoft.PolicyInsights/attestations`](https://github.com/Azure/azure-rest-api-specs-pr/blob/64f63169796b004ff32d546e12649097967dc565/specification/policyinsights/resource-manager/Microsoft.PolicyInsights/PolicyInsights/PolicyInsightsApi/Attestation.tsp#L10)
  - Scope: subscription scope
  - Resource instance path: `/subscriptions/{subscriptionId}/providers/Microsoft.PolicyInsights/attestations/{attestationName}`
  - Operations:
    - [`createOrUpdateAtSubscription`](https://github.com/Azure/azure-rest-api-specs-pr/blob/64f63169796b004ff32d546e12649097967dc565/specification/policyinsights/resource-manager/Microsoft.PolicyInsights/PolicyInsights/PolicyInsightsApi/Attestation.tsp#L98) — `PUT` (createOrUpdate)
    - [`deleteAtSubscription`](https://github.com/Azure/azure-rest-api-specs-pr/blob/64f63169796b004ff32d546e12649097967dc565/specification/policyinsights/resource-manager/Microsoft.PolicyInsights/PolicyInsights/PolicyInsightsApi/Attestation.tsp#L109) — `DELETE` (delete)
    - [`getAtSubscription`](https://github.com/Azure/azure-rest-api-specs-pr/blob/64f63169796b004ff32d546e12649097967dc565/specification/policyinsights/resource-manager/Microsoft.PolicyInsights/PolicyInsights/PolicyInsightsApi/Attestation.tsp#L89) — `GET` (read)
    - [`listForResource`](https://github.com/Azure/azure-rest-api-specs-pr/blob/64f63169796b004ff32d546e12649097967dc565/specification/policyinsights/resource-manager/Microsoft.PolicyInsights/PolicyInsights/PolicyInsightsApi/Attestation.tsp#L236) — `GET` (list)
    - [`listForResourceGroup`](https://github.com/Azure/azure-rest-api-specs-pr/blob/64f63169796b004ff32d546e12649097967dc565/specification/policyinsights/resource-manager/Microsoft.PolicyInsights/PolicyInsights/PolicyInsightsApi/Attestation.tsp#L173) — `GET` (list)
    - [`listForSubscription`](https://github.com/Azure/azure-rest-api-specs-pr/blob/64f63169796b004ff32d546e12649097967dc565/specification/policyinsights/resource-manager/Microsoft.PolicyInsights/PolicyInsights/PolicyInsightsApi/Attestation.tsp#L118) — `GET` (list)
- [`Microsoft.PolicyInsights/attestations`](https://github.com/Azure/azure-rest-api-specs-pr/blob/64f63169796b004ff32d546e12649097967dc565/specification/policyinsights/resource-manager/Microsoft.PolicyInsights/PolicyInsights/PolicyInsightsApi/Attestation.tsp#L10)
  - Scope: resource group scope
  - Resource instance path: `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.PolicyInsights/attestations/{attestationName}`
  - Operations:
    - [`createOrUpdateAtResourceGroup`](https://github.com/Azure/azure-rest-api-specs-pr/blob/64f63169796b004ff32d546e12649097967dc565/specification/policyinsights/resource-manager/Microsoft.PolicyInsights/PolicyInsights/PolicyInsightsApi/Attestation.tsp#L153) — `PUT` (createOrUpdate)
    - [`deleteAtResourceGroup`](https://github.com/Azure/azure-rest-api-specs-pr/blob/64f63169796b004ff32d546e12649097967dc565/specification/policyinsights/resource-manager/Microsoft.PolicyInsights/PolicyInsights/PolicyInsightsApi/Attestation.tsp#L164) — `DELETE` (delete)
    - [`getAtResourceGroup`](https://github.com/Azure/azure-rest-api-specs-pr/blob/64f63169796b004ff32d546e12649097967dc565/specification/policyinsights/resource-manager/Microsoft.PolicyInsights/PolicyInsights/PolicyInsightsApi/Attestation.tsp#L144) — `GET` (read)
    - [`listForResource`](https://github.com/Azure/azure-rest-api-specs-pr/blob/64f63169796b004ff32d546e12649097967dc565/specification/policyinsights/resource-manager/Microsoft.PolicyInsights/PolicyInsights/PolicyInsightsApi/Attestation.tsp#L236) — `GET` (list)
    - [`listForResourceGroup`](https://github.com/Azure/azure-rest-api-specs-pr/blob/64f63169796b004ff32d546e12649097967dc565/specification/policyinsights/resource-manager/Microsoft.PolicyInsights/PolicyInsights/PolicyInsightsApi/Attestation.tsp#L173) — `GET` (list)
    - [`listForSubscription`](https://github.com/Azure/azure-rest-api-specs-pr/blob/64f63169796b004ff32d546e12649097967dc565/specification/policyinsights/resource-manager/Microsoft.PolicyInsights/PolicyInsights/PolicyInsightsApi/Attestation.tsp#L118) — `GET` (list)

### NRNC-923151AD0B18

**Logical resource name:** `PolicyAttestation`  
**Diagnostic:** [`specification/policyinsights/resource-manager/Microsoft.PolicyInsights/PolicyInsights/PolicyInsightsApi/Attestation.tsp:144:3`](https://github.com/Azure/azure-rest-api-specs-pr/blob/64f63169796b004ff32d546e12649097967dc565/specification/policyinsights/resource-manager/Microsoft.PolicyInsights/PolicyInsights/PolicyInsightsApi/Attestation.tsp#L144)  
**Correlation:** `matched`  
**Recommendation (add-template-resource-name):** Give the operation set containing `getAtResourceGroup` a distinct logical resource name such as `PolicyAttestationResourceGroup`. Pass that name through the `AttestationResourceGroupOps.Read` invocation using its `OverrideResourceName` argument, or add a `ResourceName` parameter to the containing interface template `Attestations` and forward it consistently to every lifecycle/list operation for this resource.

**Evidence:**

- `getAtResourceGroup` is a `GET` read operation at [source](https://github.com/Azure/azure-rest-api-specs-pr/blob/64f63169796b004ff32d546e12649097967dc565/specification/policyinsights/resource-manager/Microsoft.PolicyInsights/PolicyInsights/PolicyInsightsApi/Attestation.tsp#L144).
- It is instantiated from `AttestationResourceGroupOps.Read`.
- It is declared in interface `Attestations` at [source](https://github.com/Azure/azure-rest-api-specs-pr/blob/64f63169796b004ff32d546e12649097967dc565/specification/policyinsights/resource-manager/Microsoft.PolicyInsights/PolicyInsights/PolicyInsightsApi/Attestation.tsp#L87).
- The conflicting operation resolves to `Microsoft.PolicyInsights/attestations`.

**Conflicting resources and operations:**

- [`Microsoft.PolicyInsights/attestations`](https://github.com/Azure/azure-rest-api-specs-pr/blob/64f63169796b004ff32d546e12649097967dc565/specification/policyinsights/resource-manager/Microsoft.PolicyInsights/PolicyInsights/PolicyInsightsApi/Attestation.tsp#L10)
  - Scope: tenant or provider scope
  - Resource instance path: `/{resourceId}/providers/Microsoft.PolicyInsights/attestations/{attestationName}`
  - Operations:
    - [`createOrUpdateAtResource`](https://github.com/Azure/azure-rest-api-specs-pr/blob/64f63169796b004ff32d546e12649097967dc565/specification/policyinsights/resource-manager/Microsoft.PolicyInsights/PolicyInsights/PolicyInsightsApi/Attestation.tsp#L208) — `PUT` (createOrUpdate)
    - [`deleteAtResource`](https://github.com/Azure/azure-rest-api-specs-pr/blob/64f63169796b004ff32d546e12649097967dc565/specification/policyinsights/resource-manager/Microsoft.PolicyInsights/PolicyInsights/PolicyInsightsApi/Attestation.tsp#L223) — `DELETE` (delete)
    - [`getAtResource`](https://github.com/Azure/azure-rest-api-specs-pr/blob/64f63169796b004ff32d546e12649097967dc565/specification/policyinsights/resource-manager/Microsoft.PolicyInsights/PolicyInsights/PolicyInsightsApi/Attestation.tsp#L199) — `GET` (read)
    - [`listForResource`](https://github.com/Azure/azure-rest-api-specs-pr/blob/64f63169796b004ff32d546e12649097967dc565/specification/policyinsights/resource-manager/Microsoft.PolicyInsights/PolicyInsights/PolicyInsightsApi/Attestation.tsp#L236) — `GET` (list)
    - [`listForResourceGroup`](https://github.com/Azure/azure-rest-api-specs-pr/blob/64f63169796b004ff32d546e12649097967dc565/specification/policyinsights/resource-manager/Microsoft.PolicyInsights/PolicyInsights/PolicyInsightsApi/Attestation.tsp#L173) — `GET` (list)
    - [`listForSubscription`](https://github.com/Azure/azure-rest-api-specs-pr/blob/64f63169796b004ff32d546e12649097967dc565/specification/policyinsights/resource-manager/Microsoft.PolicyInsights/PolicyInsights/PolicyInsightsApi/Attestation.tsp#L118) — `GET` (list)
- [`Microsoft.PolicyInsights/attestations`](https://github.com/Azure/azure-rest-api-specs-pr/blob/64f63169796b004ff32d546e12649097967dc565/specification/policyinsights/resource-manager/Microsoft.PolicyInsights/PolicyInsights/PolicyInsightsApi/Attestation.tsp#L10)
  - Scope: subscription scope
  - Resource instance path: `/subscriptions/{subscriptionId}/providers/Microsoft.PolicyInsights/attestations/{attestationName}`
  - Operations:
    - [`createOrUpdateAtSubscription`](https://github.com/Azure/azure-rest-api-specs-pr/blob/64f63169796b004ff32d546e12649097967dc565/specification/policyinsights/resource-manager/Microsoft.PolicyInsights/PolicyInsights/PolicyInsightsApi/Attestation.tsp#L98) — `PUT` (createOrUpdate)
    - [`deleteAtSubscription`](https://github.com/Azure/azure-rest-api-specs-pr/blob/64f63169796b004ff32d546e12649097967dc565/specification/policyinsights/resource-manager/Microsoft.PolicyInsights/PolicyInsights/PolicyInsightsApi/Attestation.tsp#L109) — `DELETE` (delete)
    - [`getAtSubscription`](https://github.com/Azure/azure-rest-api-specs-pr/blob/64f63169796b004ff32d546e12649097967dc565/specification/policyinsights/resource-manager/Microsoft.PolicyInsights/PolicyInsights/PolicyInsightsApi/Attestation.tsp#L89) — `GET` (read)
    - [`listForResource`](https://github.com/Azure/azure-rest-api-specs-pr/blob/64f63169796b004ff32d546e12649097967dc565/specification/policyinsights/resource-manager/Microsoft.PolicyInsights/PolicyInsights/PolicyInsightsApi/Attestation.tsp#L236) — `GET` (list)
    - [`listForResourceGroup`](https://github.com/Azure/azure-rest-api-specs-pr/blob/64f63169796b004ff32d546e12649097967dc565/specification/policyinsights/resource-manager/Microsoft.PolicyInsights/PolicyInsights/PolicyInsightsApi/Attestation.tsp#L173) — `GET` (list)
    - [`listForSubscription`](https://github.com/Azure/azure-rest-api-specs-pr/blob/64f63169796b004ff32d546e12649097967dc565/specification/policyinsights/resource-manager/Microsoft.PolicyInsights/PolicyInsights/PolicyInsightsApi/Attestation.tsp#L118) — `GET` (list)
- [`Microsoft.PolicyInsights/attestations`](https://github.com/Azure/azure-rest-api-specs-pr/blob/64f63169796b004ff32d546e12649097967dc565/specification/policyinsights/resource-manager/Microsoft.PolicyInsights/PolicyInsights/PolicyInsightsApi/Attestation.tsp#L10)
  - Scope: resource group scope
  - Resource instance path: `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.PolicyInsights/attestations/{attestationName}`
  - Operations:
    - [`createOrUpdateAtResourceGroup`](https://github.com/Azure/azure-rest-api-specs-pr/blob/64f63169796b004ff32d546e12649097967dc565/specification/policyinsights/resource-manager/Microsoft.PolicyInsights/PolicyInsights/PolicyInsightsApi/Attestation.tsp#L153) — `PUT` (createOrUpdate)
    - [`deleteAtResourceGroup`](https://github.com/Azure/azure-rest-api-specs-pr/blob/64f63169796b004ff32d546e12649097967dc565/specification/policyinsights/resource-manager/Microsoft.PolicyInsights/PolicyInsights/PolicyInsightsApi/Attestation.tsp#L164) — `DELETE` (delete)
    - [`getAtResourceGroup`](https://github.com/Azure/azure-rest-api-specs-pr/blob/64f63169796b004ff32d546e12649097967dc565/specification/policyinsights/resource-manager/Microsoft.PolicyInsights/PolicyInsights/PolicyInsightsApi/Attestation.tsp#L144) — `GET` (read)
    - [`listForResource`](https://github.com/Azure/azure-rest-api-specs-pr/blob/64f63169796b004ff32d546e12649097967dc565/specification/policyinsights/resource-manager/Microsoft.PolicyInsights/PolicyInsights/PolicyInsightsApi/Attestation.tsp#L236) — `GET` (list)
    - [`listForResourceGroup`](https://github.com/Azure/azure-rest-api-specs-pr/blob/64f63169796b004ff32d546e12649097967dc565/specification/policyinsights/resource-manager/Microsoft.PolicyInsights/PolicyInsights/PolicyInsightsApi/Attestation.tsp#L173) — `GET` (list)
    - [`listForSubscription`](https://github.com/Azure/azure-rest-api-specs-pr/blob/64f63169796b004ff32d546e12649097967dc565/specification/policyinsights/resource-manager/Microsoft.PolicyInsights/PolicyInsights/PolicyInsightsApi/Attestation.tsp#L118) — `GET` (list)

### NRNC-836C68F3BC81

**Logical resource name:** `PolicyRemediation`  
**Diagnostic:** [`specification/policyinsights/resource-manager/Microsoft.PolicyInsights/PolicyInsights/PolicyInsightsApi/Remediation.tsp:119:3`](https://github.com/Azure/azure-rest-api-specs-pr/blob/64f63169796b004ff32d546e12649097967dc565/specification/policyinsights/resource-manager/Microsoft.PolicyInsights/PolicyInsights/PolicyInsightsApi/Remediation.tsp#L119)  
**Correlation:** `matched`  
**Recommendation (add-template-resource-name):** Give the operation set containing `getAtManagementGroup` a distinct logical resource name such as `PolicyRemediationManagementGroup`. Pass that name through the `RemediationManagementGroupOps.Read` invocation using its `OverrideResourceName` argument, or add a `ResourceName` parameter to the containing interface template `Remediations` and forward it consistently to every lifecycle/list operation for this resource.

**Evidence:**

- `getAtManagementGroup` is a `GET` read operation at [source](https://github.com/Azure/azure-rest-api-specs-pr/blob/64f63169796b004ff32d546e12649097967dc565/specification/policyinsights/resource-manager/Microsoft.PolicyInsights/PolicyInsights/PolicyInsightsApi/Remediation.tsp#L119).
- It is instantiated from `RemediationManagementGroupOps.Read`.
- It is declared in interface `Remediations` at [source](https://github.com/Azure/azure-rest-api-specs-pr/blob/64f63169796b004ff32d546e12649097967dc565/specification/policyinsights/resource-manager/Microsoft.PolicyInsights/PolicyInsights/PolicyInsightsApi/Remediation.tsp#L117).
- The conflicting operation resolves to `Microsoft.PolicyInsights/remediations`.

**Conflicting resources and operations:**

- [`Microsoft.PolicyInsights/remediations`](https://github.com/Azure/azure-rest-api-specs-pr/blob/64f63169796b004ff32d546e12649097967dc565/specification/policyinsights/resource-manager/Microsoft.PolicyInsights/PolicyInsights/PolicyInsightsApi/Remediation.tsp#L11)
  - Scope: tenant or provider scope
  - Resource instance path: `/{resourceId}/providers/Microsoft.PolicyInsights/remediations/{remediationName}`
  - Operations:
    - [`cancelAtResource`](https://github.com/Azure/azure-rest-api-specs-pr/blob/64f63169796b004ff32d546e12649097967dc565/specification/policyinsights/resource-manager/Microsoft.PolicyInsights/PolicyInsights/PolicyInsightsApi/Remediation.tsp#L432) — `POST` (action)
    - [`createOrUpdateAtResource`](https://github.com/Azure/azure-rest-api-specs-pr/blob/64f63169796b004ff32d546e12649097967dc565/specification/policyinsights/resource-manager/Microsoft.PolicyInsights/PolicyInsights/PolicyInsightsApi/Remediation.tsp#L366) — `PUT` (createOrUpdate)
    - [`deleteAtResource`](https://github.com/Azure/azure-rest-api-specs-pr/blob/64f63169796b004ff32d546e12649097967dc565/specification/policyinsights/resource-manager/Microsoft.PolicyInsights/PolicyInsights/PolicyInsightsApi/Remediation.tsp#L375) — `DELETE` (delete)
    - [`getAtResource`](https://github.com/Azure/azure-rest-api-specs-pr/blob/64f63169796b004ff32d546e12649097967dc565/specification/policyinsights/resource-manager/Microsoft.PolicyInsights/PolicyInsights/PolicyInsightsApi/Remediation.tsp#L357) — `GET` (read)
    - [`listDeploymentsAtResource`](https://github.com/Azure/azure-rest-api-specs-pr/blob/64f63169796b004ff32d546e12649097967dc565/specification/policyinsights/resource-manager/Microsoft.PolicyInsights/PolicyInsights/PolicyInsightsApi/Remediation.tsp#L410) — `POST` (action)
    - [`listForManagementGroup`](https://github.com/Azure/azure-rest-api-specs-pr/blob/64f63169796b004ff32d546e12649097967dc565/specification/policyinsights/resource-manager/Microsoft.PolicyInsights/PolicyInsights/PolicyInsightsApi/Remediation.tsp#L151) — `GET` (list)
    - [`listForResource`](https://github.com/Azure/azure-rest-api-specs-pr/blob/64f63169796b004ff32d546e12649097967dc565/specification/policyinsights/resource-manager/Microsoft.PolicyInsights/PolicyInsights/PolicyInsightsApi/Remediation.tsp#L385) — `GET` (list)
    - [`listForResourceGroup`](https://github.com/Azure/azure-rest-api-specs-pr/blob/64f63169796b004ff32d546e12649097967dc565/specification/policyinsights/resource-manager/Microsoft.PolicyInsights/PolicyInsights/PolicyInsightsApi/Remediation.tsp#L296) — `GET` (list)
    - [`listForSubscription`](https://github.com/Azure/azure-rest-api-specs-pr/blob/64f63169796b004ff32d546e12649097967dc565/specification/policyinsights/resource-manager/Microsoft.PolicyInsights/PolicyInsights/PolicyInsightsApi/Remediation.tsp#L206) — `GET` (list)
- [`Microsoft.PolicyInsights/remediations`](https://github.com/Azure/azure-rest-api-specs-pr/blob/64f63169796b004ff32d546e12649097967dc565/specification/policyinsights/resource-manager/Microsoft.PolicyInsights/PolicyInsights/PolicyInsightsApi/Remediation.tsp#L11)
  - Scope: management group scope
  - Resource instance path: `/providers/{managementGroupsNamespace}/managementGroups/{managementGroupId}/providers/Microsoft.PolicyInsights/remediations/{remediationName}`
  - Operations:
    - [`createOrUpdateAtManagementGroup`](https://github.com/Azure/azure-rest-api-specs-pr/blob/64f63169796b004ff32d546e12649097967dc565/specification/policyinsights/resource-manager/Microsoft.PolicyInsights/PolicyInsights/PolicyInsightsApi/Remediation.tsp#L128) — `PUT` (createOrUpdate)
    - [`deleteAtManagementGroup`](https://github.com/Azure/azure-rest-api-specs-pr/blob/64f63169796b004ff32d546e12649097967dc565/specification/policyinsights/resource-manager/Microsoft.PolicyInsights/PolicyInsights/PolicyInsightsApi/Remediation.tsp#L140) — `DELETE` (delete)
    - [`getAtManagementGroup`](https://github.com/Azure/azure-rest-api-specs-pr/blob/64f63169796b004ff32d546e12649097967dc565/specification/policyinsights/resource-manager/Microsoft.PolicyInsights/PolicyInsights/PolicyInsightsApi/Remediation.tsp#L119) — `GET` (read)
    - [`listForManagementGroup`](https://github.com/Azure/azure-rest-api-specs-pr/blob/64f63169796b004ff32d546e12649097967dc565/specification/policyinsights/resource-manager/Microsoft.PolicyInsights/PolicyInsights/PolicyInsightsApi/Remediation.tsp#L151) — `GET` (list)
    - [`listForResource`](https://github.com/Azure/azure-rest-api-specs-pr/blob/64f63169796b004ff32d546e12649097967dc565/specification/policyinsights/resource-manager/Microsoft.PolicyInsights/PolicyInsights/PolicyInsightsApi/Remediation.tsp#L385) — `GET` (list)
    - [`listForResourceGroup`](https://github.com/Azure/azure-rest-api-specs-pr/blob/64f63169796b004ff32d546e12649097967dc565/specification/policyinsights/resource-manager/Microsoft.PolicyInsights/PolicyInsights/PolicyInsightsApi/Remediation.tsp#L296) — `GET` (list)
    - [`listForSubscription`](https://github.com/Azure/azure-rest-api-specs-pr/blob/64f63169796b004ff32d546e12649097967dc565/specification/policyinsights/resource-manager/Microsoft.PolicyInsights/PolicyInsights/PolicyInsightsApi/Remediation.tsp#L206) — `GET` (list)
- [`Microsoft.PolicyInsights/remediations`](https://github.com/Azure/azure-rest-api-specs-pr/blob/64f63169796b004ff32d546e12649097967dc565/specification/policyinsights/resource-manager/Microsoft.PolicyInsights/PolicyInsights/PolicyInsightsApi/Remediation.tsp#L11)
  - Scope: subscription scope
  - Resource instance path: `/subscriptions/{subscriptionId}/providers/Microsoft.PolicyInsights/remediations/{remediationName}`
  - Operations:
    - [`cancelAtSubscription`](https://github.com/Azure/azure-rest-api-specs-pr/blob/64f63169796b004ff32d546e12649097967dc565/specification/policyinsights/resource-manager/Microsoft.PolicyInsights/PolicyInsights/PolicyInsightsApi/Remediation.tsp#L255) — `POST` (action)
    - [`createOrUpdateAtSubscription`](https://github.com/Azure/azure-rest-api-specs-pr/blob/64f63169796b004ff32d546e12649097967dc565/specification/policyinsights/resource-manager/Microsoft.PolicyInsights/PolicyInsights/PolicyInsightsApi/Remediation.tsp#L186) — `PUT` (createOrUpdate)
    - [`deleteAtSubscription`](https://github.com/Azure/azure-rest-api-specs-pr/blob/64f63169796b004ff32d546e12649097967dc565/specification/policyinsights/resource-manager/Microsoft.PolicyInsights/PolicyInsights/PolicyInsightsApi/Remediation.tsp#L195) — `DELETE` (delete)
    - [`getAtSubscription`](https://github.com/Azure/azure-rest-api-specs-pr/blob/64f63169796b004ff32d546e12649097967dc565/specification/policyinsights/resource-manager/Microsoft.PolicyInsights/PolicyInsights/PolicyInsightsApi/Remediation.tsp#L177) — `GET` (read)
    - [`listDeploymentsAtSubscription`](https://github.com/Azure/azure-rest-api-specs-pr/blob/64f63169796b004ff32d546e12649097967dc565/specification/policyinsights/resource-manager/Microsoft.PolicyInsights/PolicyInsights/PolicyInsightsApi/Remediation.tsp#L232) — `POST` (action)
    - [`listForManagementGroup`](https://github.com/Azure/azure-rest-api-specs-pr/blob/64f63169796b004ff32d546e12649097967dc565/specification/policyinsights/resource-manager/Microsoft.PolicyInsights/PolicyInsights/PolicyInsightsApi/Remediation.tsp#L151) — `GET` (list)
    - [`listForResource`](https://github.com/Azure/azure-rest-api-specs-pr/blob/64f63169796b004ff32d546e12649097967dc565/specification/policyinsights/resource-manager/Microsoft.PolicyInsights/PolicyInsights/PolicyInsightsApi/Remediation.tsp#L385) — `GET` (list)
    - [`listForResourceGroup`](https://github.com/Azure/azure-rest-api-specs-pr/blob/64f63169796b004ff32d546e12649097967dc565/specification/policyinsights/resource-manager/Microsoft.PolicyInsights/PolicyInsights/PolicyInsightsApi/Remediation.tsp#L296) — `GET` (list)
    - [`listForSubscription`](https://github.com/Azure/azure-rest-api-specs-pr/blob/64f63169796b004ff32d546e12649097967dc565/specification/policyinsights/resource-manager/Microsoft.PolicyInsights/PolicyInsights/PolicyInsightsApi/Remediation.tsp#L206) — `GET` (list)
- [`Microsoft.PolicyInsights/remediations`](https://github.com/Azure/azure-rest-api-specs-pr/blob/64f63169796b004ff32d546e12649097967dc565/specification/policyinsights/resource-manager/Microsoft.PolicyInsights/PolicyInsights/PolicyInsightsApi/Remediation.tsp#L11)
  - Scope: resource group scope
  - Resource instance path: `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.PolicyInsights/remediations/{remediationName}`
  - Operations:
    - [`cancelAtResourceGroup`](https://github.com/Azure/azure-rest-api-specs-pr/blob/64f63169796b004ff32d546e12649097967dc565/specification/policyinsights/resource-manager/Microsoft.PolicyInsights/PolicyInsights/PolicyInsightsApi/Remediation.tsp#L345) — `POST` (action)
    - [`createOrUpdateAtResourceGroup`](https://github.com/Azure/azure-rest-api-specs-pr/blob/64f63169796b004ff32d546e12649097967dc565/specification/policyinsights/resource-manager/Microsoft.PolicyInsights/PolicyInsights/PolicyInsightsApi/Remediation.tsp#L276) — `PUT` (createOrUpdate)
    - [`deleteAtResourceGroup`](https://github.com/Azure/azure-rest-api-specs-pr/blob/64f63169796b004ff32d546e12649097967dc565/specification/policyinsights/resource-manager/Microsoft.PolicyInsights/PolicyInsights/PolicyInsightsApi/Remediation.tsp#L285) — `DELETE` (delete)
    - [`getAtResourceGroup`](https://github.com/Azure/azure-rest-api-specs-pr/blob/64f63169796b004ff32d546e12649097967dc565/specification/policyinsights/resource-manager/Microsoft.PolicyInsights/PolicyInsights/PolicyInsightsApi/Remediation.tsp#L267) — `GET` (read)
    - [`listDeploymentsAtResourceGroup`](https://github.com/Azure/azure-rest-api-specs-pr/blob/64f63169796b004ff32d546e12649097967dc565/specification/policyinsights/resource-manager/Microsoft.PolicyInsights/PolicyInsights/PolicyInsightsApi/Remediation.tsp#L322) — `POST` (action)
    - [`listForManagementGroup`](https://github.com/Azure/azure-rest-api-specs-pr/blob/64f63169796b004ff32d546e12649097967dc565/specification/policyinsights/resource-manager/Microsoft.PolicyInsights/PolicyInsights/PolicyInsightsApi/Remediation.tsp#L151) — `GET` (list)
    - [`listForResource`](https://github.com/Azure/azure-rest-api-specs-pr/blob/64f63169796b004ff32d546e12649097967dc565/specification/policyinsights/resource-manager/Microsoft.PolicyInsights/PolicyInsights/PolicyInsightsApi/Remediation.tsp#L385) — `GET` (list)
    - [`listForResourceGroup`](https://github.com/Azure/azure-rest-api-specs-pr/blob/64f63169796b004ff32d546e12649097967dc565/specification/policyinsights/resource-manager/Microsoft.PolicyInsights/PolicyInsights/PolicyInsightsApi/Remediation.tsp#L296) — `GET` (list)
    - [`listForSubscription`](https://github.com/Azure/azure-rest-api-specs-pr/blob/64f63169796b004ff32d546e12649097967dc565/specification/policyinsights/resource-manager/Microsoft.PolicyInsights/PolicyInsights/PolicyInsightsApi/Remediation.tsp#L206) — `GET` (list)

### NRNC-F68EC7E0B51F

**Logical resource name:** `PolicyRemediation`  
**Diagnostic:** [`specification/policyinsights/resource-manager/Microsoft.PolicyInsights/PolicyInsights/PolicyInsightsApi/Remediation.tsp:177:3`](https://github.com/Azure/azure-rest-api-specs-pr/blob/64f63169796b004ff32d546e12649097967dc565/specification/policyinsights/resource-manager/Microsoft.PolicyInsights/PolicyInsights/PolicyInsightsApi/Remediation.tsp#L177)  
**Correlation:** `matched`  
**Recommendation (add-template-resource-name):** Give the operation set containing `getAtSubscription` a distinct logical resource name such as `PolicyRemediationSubscription`. Pass that name through the `RemediationSubscriptionOps.Read` invocation using its `OverrideResourceName` argument, or add a `ResourceName` parameter to the containing interface template `Remediations` and forward it consistently to every lifecycle/list operation for this resource.

**Evidence:**

- `getAtSubscription` is a `GET` read operation at [source](https://github.com/Azure/azure-rest-api-specs-pr/blob/64f63169796b004ff32d546e12649097967dc565/specification/policyinsights/resource-manager/Microsoft.PolicyInsights/PolicyInsights/PolicyInsightsApi/Remediation.tsp#L177).
- It is instantiated from `RemediationSubscriptionOps.Read`.
- It is declared in interface `Remediations` at [source](https://github.com/Azure/azure-rest-api-specs-pr/blob/64f63169796b004ff32d546e12649097967dc565/specification/policyinsights/resource-manager/Microsoft.PolicyInsights/PolicyInsights/PolicyInsightsApi/Remediation.tsp#L117).
- The conflicting operation resolves to `Microsoft.PolicyInsights/remediations`.

**Conflicting resources and operations:**

- [`Microsoft.PolicyInsights/remediations`](https://github.com/Azure/azure-rest-api-specs-pr/blob/64f63169796b004ff32d546e12649097967dc565/specification/policyinsights/resource-manager/Microsoft.PolicyInsights/PolicyInsights/PolicyInsightsApi/Remediation.tsp#L11)
  - Scope: tenant or provider scope
  - Resource instance path: `/{resourceId}/providers/Microsoft.PolicyInsights/remediations/{remediationName}`
  - Operations:
    - [`cancelAtResource`](https://github.com/Azure/azure-rest-api-specs-pr/blob/64f63169796b004ff32d546e12649097967dc565/specification/policyinsights/resource-manager/Microsoft.PolicyInsights/PolicyInsights/PolicyInsightsApi/Remediation.tsp#L432) — `POST` (action)
    - [`createOrUpdateAtResource`](https://github.com/Azure/azure-rest-api-specs-pr/blob/64f63169796b004ff32d546e12649097967dc565/specification/policyinsights/resource-manager/Microsoft.PolicyInsights/PolicyInsights/PolicyInsightsApi/Remediation.tsp#L366) — `PUT` (createOrUpdate)
    - [`deleteAtResource`](https://github.com/Azure/azure-rest-api-specs-pr/blob/64f63169796b004ff32d546e12649097967dc565/specification/policyinsights/resource-manager/Microsoft.PolicyInsights/PolicyInsights/PolicyInsightsApi/Remediation.tsp#L375) — `DELETE` (delete)
    - [`getAtResource`](https://github.com/Azure/azure-rest-api-specs-pr/blob/64f63169796b004ff32d546e12649097967dc565/specification/policyinsights/resource-manager/Microsoft.PolicyInsights/PolicyInsights/PolicyInsightsApi/Remediation.tsp#L357) — `GET` (read)
    - [`listDeploymentsAtResource`](https://github.com/Azure/azure-rest-api-specs-pr/blob/64f63169796b004ff32d546e12649097967dc565/specification/policyinsights/resource-manager/Microsoft.PolicyInsights/PolicyInsights/PolicyInsightsApi/Remediation.tsp#L410) — `POST` (action)
    - [`listForManagementGroup`](https://github.com/Azure/azure-rest-api-specs-pr/blob/64f63169796b004ff32d546e12649097967dc565/specification/policyinsights/resource-manager/Microsoft.PolicyInsights/PolicyInsights/PolicyInsightsApi/Remediation.tsp#L151) — `GET` (list)
    - [`listForResource`](https://github.com/Azure/azure-rest-api-specs-pr/blob/64f63169796b004ff32d546e12649097967dc565/specification/policyinsights/resource-manager/Microsoft.PolicyInsights/PolicyInsights/PolicyInsightsApi/Remediation.tsp#L385) — `GET` (list)
    - [`listForResourceGroup`](https://github.com/Azure/azure-rest-api-specs-pr/blob/64f63169796b004ff32d546e12649097967dc565/specification/policyinsights/resource-manager/Microsoft.PolicyInsights/PolicyInsights/PolicyInsightsApi/Remediation.tsp#L296) — `GET` (list)
    - [`listForSubscription`](https://github.com/Azure/azure-rest-api-specs-pr/blob/64f63169796b004ff32d546e12649097967dc565/specification/policyinsights/resource-manager/Microsoft.PolicyInsights/PolicyInsights/PolicyInsightsApi/Remediation.tsp#L206) — `GET` (list)
- [`Microsoft.PolicyInsights/remediations`](https://github.com/Azure/azure-rest-api-specs-pr/blob/64f63169796b004ff32d546e12649097967dc565/specification/policyinsights/resource-manager/Microsoft.PolicyInsights/PolicyInsights/PolicyInsightsApi/Remediation.tsp#L11)
  - Scope: management group scope
  - Resource instance path: `/providers/{managementGroupsNamespace}/managementGroups/{managementGroupId}/providers/Microsoft.PolicyInsights/remediations/{remediationName}`
  - Operations:
    - [`createOrUpdateAtManagementGroup`](https://github.com/Azure/azure-rest-api-specs-pr/blob/64f63169796b004ff32d546e12649097967dc565/specification/policyinsights/resource-manager/Microsoft.PolicyInsights/PolicyInsights/PolicyInsightsApi/Remediation.tsp#L128) — `PUT` (createOrUpdate)
    - [`deleteAtManagementGroup`](https://github.com/Azure/azure-rest-api-specs-pr/blob/64f63169796b004ff32d546e12649097967dc565/specification/policyinsights/resource-manager/Microsoft.PolicyInsights/PolicyInsights/PolicyInsightsApi/Remediation.tsp#L140) — `DELETE` (delete)
    - [`getAtManagementGroup`](https://github.com/Azure/azure-rest-api-specs-pr/blob/64f63169796b004ff32d546e12649097967dc565/specification/policyinsights/resource-manager/Microsoft.PolicyInsights/PolicyInsights/PolicyInsightsApi/Remediation.tsp#L119) — `GET` (read)
    - [`listForManagementGroup`](https://github.com/Azure/azure-rest-api-specs-pr/blob/64f63169796b004ff32d546e12649097967dc565/specification/policyinsights/resource-manager/Microsoft.PolicyInsights/PolicyInsights/PolicyInsightsApi/Remediation.tsp#L151) — `GET` (list)
    - [`listForResource`](https://github.com/Azure/azure-rest-api-specs-pr/blob/64f63169796b004ff32d546e12649097967dc565/specification/policyinsights/resource-manager/Microsoft.PolicyInsights/PolicyInsights/PolicyInsightsApi/Remediation.tsp#L385) — `GET` (list)
    - [`listForResourceGroup`](https://github.com/Azure/azure-rest-api-specs-pr/blob/64f63169796b004ff32d546e12649097967dc565/specification/policyinsights/resource-manager/Microsoft.PolicyInsights/PolicyInsights/PolicyInsightsApi/Remediation.tsp#L296) — `GET` (list)
    - [`listForSubscription`](https://github.com/Azure/azure-rest-api-specs-pr/blob/64f63169796b004ff32d546e12649097967dc565/specification/policyinsights/resource-manager/Microsoft.PolicyInsights/PolicyInsights/PolicyInsightsApi/Remediation.tsp#L206) — `GET` (list)
- [`Microsoft.PolicyInsights/remediations`](https://github.com/Azure/azure-rest-api-specs-pr/blob/64f63169796b004ff32d546e12649097967dc565/specification/policyinsights/resource-manager/Microsoft.PolicyInsights/PolicyInsights/PolicyInsightsApi/Remediation.tsp#L11)
  - Scope: subscription scope
  - Resource instance path: `/subscriptions/{subscriptionId}/providers/Microsoft.PolicyInsights/remediations/{remediationName}`
  - Operations:
    - [`cancelAtSubscription`](https://github.com/Azure/azure-rest-api-specs-pr/blob/64f63169796b004ff32d546e12649097967dc565/specification/policyinsights/resource-manager/Microsoft.PolicyInsights/PolicyInsights/PolicyInsightsApi/Remediation.tsp#L255) — `POST` (action)
    - [`createOrUpdateAtSubscription`](https://github.com/Azure/azure-rest-api-specs-pr/blob/64f63169796b004ff32d546e12649097967dc565/specification/policyinsights/resource-manager/Microsoft.PolicyInsights/PolicyInsights/PolicyInsightsApi/Remediation.tsp#L186) — `PUT` (createOrUpdate)
    - [`deleteAtSubscription`](https://github.com/Azure/azure-rest-api-specs-pr/blob/64f63169796b004ff32d546e12649097967dc565/specification/policyinsights/resource-manager/Microsoft.PolicyInsights/PolicyInsights/PolicyInsightsApi/Remediation.tsp#L195) — `DELETE` (delete)
    - [`getAtSubscription`](https://github.com/Azure/azure-rest-api-specs-pr/blob/64f63169796b004ff32d546e12649097967dc565/specification/policyinsights/resource-manager/Microsoft.PolicyInsights/PolicyInsights/PolicyInsightsApi/Remediation.tsp#L177) — `GET` (read)
    - [`listDeploymentsAtSubscription`](https://github.com/Azure/azure-rest-api-specs-pr/blob/64f63169796b004ff32d546e12649097967dc565/specification/policyinsights/resource-manager/Microsoft.PolicyInsights/PolicyInsights/PolicyInsightsApi/Remediation.tsp#L232) — `POST` (action)
    - [`listForManagementGroup`](https://github.com/Azure/azure-rest-api-specs-pr/blob/64f63169796b004ff32d546e12649097967dc565/specification/policyinsights/resource-manager/Microsoft.PolicyInsights/PolicyInsights/PolicyInsightsApi/Remediation.tsp#L151) — `GET` (list)
    - [`listForResource`](https://github.com/Azure/azure-rest-api-specs-pr/blob/64f63169796b004ff32d546e12649097967dc565/specification/policyinsights/resource-manager/Microsoft.PolicyInsights/PolicyInsights/PolicyInsightsApi/Remediation.tsp#L385) — `GET` (list)
    - [`listForResourceGroup`](https://github.com/Azure/azure-rest-api-specs-pr/blob/64f63169796b004ff32d546e12649097967dc565/specification/policyinsights/resource-manager/Microsoft.PolicyInsights/PolicyInsights/PolicyInsightsApi/Remediation.tsp#L296) — `GET` (list)
    - [`listForSubscription`](https://github.com/Azure/azure-rest-api-specs-pr/blob/64f63169796b004ff32d546e12649097967dc565/specification/policyinsights/resource-manager/Microsoft.PolicyInsights/PolicyInsights/PolicyInsightsApi/Remediation.tsp#L206) — `GET` (list)
- [`Microsoft.PolicyInsights/remediations`](https://github.com/Azure/azure-rest-api-specs-pr/blob/64f63169796b004ff32d546e12649097967dc565/specification/policyinsights/resource-manager/Microsoft.PolicyInsights/PolicyInsights/PolicyInsightsApi/Remediation.tsp#L11)
  - Scope: resource group scope
  - Resource instance path: `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.PolicyInsights/remediations/{remediationName}`
  - Operations:
    - [`cancelAtResourceGroup`](https://github.com/Azure/azure-rest-api-specs-pr/blob/64f63169796b004ff32d546e12649097967dc565/specification/policyinsights/resource-manager/Microsoft.PolicyInsights/PolicyInsights/PolicyInsightsApi/Remediation.tsp#L345) — `POST` (action)
    - [`createOrUpdateAtResourceGroup`](https://github.com/Azure/azure-rest-api-specs-pr/blob/64f63169796b004ff32d546e12649097967dc565/specification/policyinsights/resource-manager/Microsoft.PolicyInsights/PolicyInsights/PolicyInsightsApi/Remediation.tsp#L276) — `PUT` (createOrUpdate)
    - [`deleteAtResourceGroup`](https://github.com/Azure/azure-rest-api-specs-pr/blob/64f63169796b004ff32d546e12649097967dc565/specification/policyinsights/resource-manager/Microsoft.PolicyInsights/PolicyInsights/PolicyInsightsApi/Remediation.tsp#L285) — `DELETE` (delete)
    - [`getAtResourceGroup`](https://github.com/Azure/azure-rest-api-specs-pr/blob/64f63169796b004ff32d546e12649097967dc565/specification/policyinsights/resource-manager/Microsoft.PolicyInsights/PolicyInsights/PolicyInsightsApi/Remediation.tsp#L267) — `GET` (read)
    - [`listDeploymentsAtResourceGroup`](https://github.com/Azure/azure-rest-api-specs-pr/blob/64f63169796b004ff32d546e12649097967dc565/specification/policyinsights/resource-manager/Microsoft.PolicyInsights/PolicyInsights/PolicyInsightsApi/Remediation.tsp#L322) — `POST` (action)
    - [`listForManagementGroup`](https://github.com/Azure/azure-rest-api-specs-pr/blob/64f63169796b004ff32d546e12649097967dc565/specification/policyinsights/resource-manager/Microsoft.PolicyInsights/PolicyInsights/PolicyInsightsApi/Remediation.tsp#L151) — `GET` (list)
    - [`listForResource`](https://github.com/Azure/azure-rest-api-specs-pr/blob/64f63169796b004ff32d546e12649097967dc565/specification/policyinsights/resource-manager/Microsoft.PolicyInsights/PolicyInsights/PolicyInsightsApi/Remediation.tsp#L385) — `GET` (list)
    - [`listForResourceGroup`](https://github.com/Azure/azure-rest-api-specs-pr/blob/64f63169796b004ff32d546e12649097967dc565/specification/policyinsights/resource-manager/Microsoft.PolicyInsights/PolicyInsights/PolicyInsightsApi/Remediation.tsp#L296) — `GET` (list)
    - [`listForSubscription`](https://github.com/Azure/azure-rest-api-specs-pr/blob/64f63169796b004ff32d546e12649097967dc565/specification/policyinsights/resource-manager/Microsoft.PolicyInsights/PolicyInsights/PolicyInsightsApi/Remediation.tsp#L206) — `GET` (list)

### NRNC-480F026D2F06

**Logical resource name:** `PolicyRemediation`  
**Diagnostic:** [`specification/policyinsights/resource-manager/Microsoft.PolicyInsights/PolicyInsights/PolicyInsightsApi/Remediation.tsp:267:3`](https://github.com/Azure/azure-rest-api-specs-pr/blob/64f63169796b004ff32d546e12649097967dc565/specification/policyinsights/resource-manager/Microsoft.PolicyInsights/PolicyInsights/PolicyInsightsApi/Remediation.tsp#L267)  
**Correlation:** `matched`  
**Recommendation (add-template-resource-name):** Give the operation set containing `getAtResourceGroup` a distinct logical resource name such as `PolicyRemediationResourceGroup`. Pass that name through the `RemediationResourceGroupOps.Read` invocation using its `OverrideResourceName` argument, or add a `ResourceName` parameter to the containing interface template `Remediations` and forward it consistently to every lifecycle/list operation for this resource.

**Evidence:**

- `getAtResourceGroup` is a `GET` read operation at [source](https://github.com/Azure/azure-rest-api-specs-pr/blob/64f63169796b004ff32d546e12649097967dc565/specification/policyinsights/resource-manager/Microsoft.PolicyInsights/PolicyInsights/PolicyInsightsApi/Remediation.tsp#L267).
- It is instantiated from `RemediationResourceGroupOps.Read`.
- It is declared in interface `Remediations` at [source](https://github.com/Azure/azure-rest-api-specs-pr/blob/64f63169796b004ff32d546e12649097967dc565/specification/policyinsights/resource-manager/Microsoft.PolicyInsights/PolicyInsights/PolicyInsightsApi/Remediation.tsp#L117).
- The conflicting operation resolves to `Microsoft.PolicyInsights/remediations`.

**Conflicting resources and operations:**

- [`Microsoft.PolicyInsights/remediations`](https://github.com/Azure/azure-rest-api-specs-pr/blob/64f63169796b004ff32d546e12649097967dc565/specification/policyinsights/resource-manager/Microsoft.PolicyInsights/PolicyInsights/PolicyInsightsApi/Remediation.tsp#L11)
  - Scope: tenant or provider scope
  - Resource instance path: `/{resourceId}/providers/Microsoft.PolicyInsights/remediations/{remediationName}`
  - Operations:
    - [`cancelAtResource`](https://github.com/Azure/azure-rest-api-specs-pr/blob/64f63169796b004ff32d546e12649097967dc565/specification/policyinsights/resource-manager/Microsoft.PolicyInsights/PolicyInsights/PolicyInsightsApi/Remediation.tsp#L432) — `POST` (action)
    - [`createOrUpdateAtResource`](https://github.com/Azure/azure-rest-api-specs-pr/blob/64f63169796b004ff32d546e12649097967dc565/specification/policyinsights/resource-manager/Microsoft.PolicyInsights/PolicyInsights/PolicyInsightsApi/Remediation.tsp#L366) — `PUT` (createOrUpdate)
    - [`deleteAtResource`](https://github.com/Azure/azure-rest-api-specs-pr/blob/64f63169796b004ff32d546e12649097967dc565/specification/policyinsights/resource-manager/Microsoft.PolicyInsights/PolicyInsights/PolicyInsightsApi/Remediation.tsp#L375) — `DELETE` (delete)
    - [`getAtResource`](https://github.com/Azure/azure-rest-api-specs-pr/blob/64f63169796b004ff32d546e12649097967dc565/specification/policyinsights/resource-manager/Microsoft.PolicyInsights/PolicyInsights/PolicyInsightsApi/Remediation.tsp#L357) — `GET` (read)
    - [`listDeploymentsAtResource`](https://github.com/Azure/azure-rest-api-specs-pr/blob/64f63169796b004ff32d546e12649097967dc565/specification/policyinsights/resource-manager/Microsoft.PolicyInsights/PolicyInsights/PolicyInsightsApi/Remediation.tsp#L410) — `POST` (action)
    - [`listForManagementGroup`](https://github.com/Azure/azure-rest-api-specs-pr/blob/64f63169796b004ff32d546e12649097967dc565/specification/policyinsights/resource-manager/Microsoft.PolicyInsights/PolicyInsights/PolicyInsightsApi/Remediation.tsp#L151) — `GET` (list)
    - [`listForResource`](https://github.com/Azure/azure-rest-api-specs-pr/blob/64f63169796b004ff32d546e12649097967dc565/specification/policyinsights/resource-manager/Microsoft.PolicyInsights/PolicyInsights/PolicyInsightsApi/Remediation.tsp#L385) — `GET` (list)
    - [`listForResourceGroup`](https://github.com/Azure/azure-rest-api-specs-pr/blob/64f63169796b004ff32d546e12649097967dc565/specification/policyinsights/resource-manager/Microsoft.PolicyInsights/PolicyInsights/PolicyInsightsApi/Remediation.tsp#L296) — `GET` (list)
    - [`listForSubscription`](https://github.com/Azure/azure-rest-api-specs-pr/blob/64f63169796b004ff32d546e12649097967dc565/specification/policyinsights/resource-manager/Microsoft.PolicyInsights/PolicyInsights/PolicyInsightsApi/Remediation.tsp#L206) — `GET` (list)
- [`Microsoft.PolicyInsights/remediations`](https://github.com/Azure/azure-rest-api-specs-pr/blob/64f63169796b004ff32d546e12649097967dc565/specification/policyinsights/resource-manager/Microsoft.PolicyInsights/PolicyInsights/PolicyInsightsApi/Remediation.tsp#L11)
  - Scope: management group scope
  - Resource instance path: `/providers/{managementGroupsNamespace}/managementGroups/{managementGroupId}/providers/Microsoft.PolicyInsights/remediations/{remediationName}`
  - Operations:
    - [`createOrUpdateAtManagementGroup`](https://github.com/Azure/azure-rest-api-specs-pr/blob/64f63169796b004ff32d546e12649097967dc565/specification/policyinsights/resource-manager/Microsoft.PolicyInsights/PolicyInsights/PolicyInsightsApi/Remediation.tsp#L128) — `PUT` (createOrUpdate)
    - [`deleteAtManagementGroup`](https://github.com/Azure/azure-rest-api-specs-pr/blob/64f63169796b004ff32d546e12649097967dc565/specification/policyinsights/resource-manager/Microsoft.PolicyInsights/PolicyInsights/PolicyInsightsApi/Remediation.tsp#L140) — `DELETE` (delete)
    - [`getAtManagementGroup`](https://github.com/Azure/azure-rest-api-specs-pr/blob/64f63169796b004ff32d546e12649097967dc565/specification/policyinsights/resource-manager/Microsoft.PolicyInsights/PolicyInsights/PolicyInsightsApi/Remediation.tsp#L119) — `GET` (read)
    - [`listForManagementGroup`](https://github.com/Azure/azure-rest-api-specs-pr/blob/64f63169796b004ff32d546e12649097967dc565/specification/policyinsights/resource-manager/Microsoft.PolicyInsights/PolicyInsights/PolicyInsightsApi/Remediation.tsp#L151) — `GET` (list)
    - [`listForResource`](https://github.com/Azure/azure-rest-api-specs-pr/blob/64f63169796b004ff32d546e12649097967dc565/specification/policyinsights/resource-manager/Microsoft.PolicyInsights/PolicyInsights/PolicyInsightsApi/Remediation.tsp#L385) — `GET` (list)
    - [`listForResourceGroup`](https://github.com/Azure/azure-rest-api-specs-pr/blob/64f63169796b004ff32d546e12649097967dc565/specification/policyinsights/resource-manager/Microsoft.PolicyInsights/PolicyInsights/PolicyInsightsApi/Remediation.tsp#L296) — `GET` (list)
    - [`listForSubscription`](https://github.com/Azure/azure-rest-api-specs-pr/blob/64f63169796b004ff32d546e12649097967dc565/specification/policyinsights/resource-manager/Microsoft.PolicyInsights/PolicyInsights/PolicyInsightsApi/Remediation.tsp#L206) — `GET` (list)
- [`Microsoft.PolicyInsights/remediations`](https://github.com/Azure/azure-rest-api-specs-pr/blob/64f63169796b004ff32d546e12649097967dc565/specification/policyinsights/resource-manager/Microsoft.PolicyInsights/PolicyInsights/PolicyInsightsApi/Remediation.tsp#L11)
  - Scope: subscription scope
  - Resource instance path: `/subscriptions/{subscriptionId}/providers/Microsoft.PolicyInsights/remediations/{remediationName}`
  - Operations:
    - [`cancelAtSubscription`](https://github.com/Azure/azure-rest-api-specs-pr/blob/64f63169796b004ff32d546e12649097967dc565/specification/policyinsights/resource-manager/Microsoft.PolicyInsights/PolicyInsights/PolicyInsightsApi/Remediation.tsp#L255) — `POST` (action)
    - [`createOrUpdateAtSubscription`](https://github.com/Azure/azure-rest-api-specs-pr/blob/64f63169796b004ff32d546e12649097967dc565/specification/policyinsights/resource-manager/Microsoft.PolicyInsights/PolicyInsights/PolicyInsightsApi/Remediation.tsp#L186) — `PUT` (createOrUpdate)
    - [`deleteAtSubscription`](https://github.com/Azure/azure-rest-api-specs-pr/blob/64f63169796b004ff32d546e12649097967dc565/specification/policyinsights/resource-manager/Microsoft.PolicyInsights/PolicyInsights/PolicyInsightsApi/Remediation.tsp#L195) — `DELETE` (delete)
    - [`getAtSubscription`](https://github.com/Azure/azure-rest-api-specs-pr/blob/64f63169796b004ff32d546e12649097967dc565/specification/policyinsights/resource-manager/Microsoft.PolicyInsights/PolicyInsights/PolicyInsightsApi/Remediation.tsp#L177) — `GET` (read)
    - [`listDeploymentsAtSubscription`](https://github.com/Azure/azure-rest-api-specs-pr/blob/64f63169796b004ff32d546e12649097967dc565/specification/policyinsights/resource-manager/Microsoft.PolicyInsights/PolicyInsights/PolicyInsightsApi/Remediation.tsp#L232) — `POST` (action)
    - [`listForManagementGroup`](https://github.com/Azure/azure-rest-api-specs-pr/blob/64f63169796b004ff32d546e12649097967dc565/specification/policyinsights/resource-manager/Microsoft.PolicyInsights/PolicyInsights/PolicyInsightsApi/Remediation.tsp#L151) — `GET` (list)
    - [`listForResource`](https://github.com/Azure/azure-rest-api-specs-pr/blob/64f63169796b004ff32d546e12649097967dc565/specification/policyinsights/resource-manager/Microsoft.PolicyInsights/PolicyInsights/PolicyInsightsApi/Remediation.tsp#L385) — `GET` (list)
    - [`listForResourceGroup`](https://github.com/Azure/azure-rest-api-specs-pr/blob/64f63169796b004ff32d546e12649097967dc565/specification/policyinsights/resource-manager/Microsoft.PolicyInsights/PolicyInsights/PolicyInsightsApi/Remediation.tsp#L296) — `GET` (list)
    - [`listForSubscription`](https://github.com/Azure/azure-rest-api-specs-pr/blob/64f63169796b004ff32d546e12649097967dc565/specification/policyinsights/resource-manager/Microsoft.PolicyInsights/PolicyInsights/PolicyInsightsApi/Remediation.tsp#L206) — `GET` (list)
- [`Microsoft.PolicyInsights/remediations`](https://github.com/Azure/azure-rest-api-specs-pr/blob/64f63169796b004ff32d546e12649097967dc565/specification/policyinsights/resource-manager/Microsoft.PolicyInsights/PolicyInsights/PolicyInsightsApi/Remediation.tsp#L11)
  - Scope: resource group scope
  - Resource instance path: `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.PolicyInsights/remediations/{remediationName}`
  - Operations:
    - [`cancelAtResourceGroup`](https://github.com/Azure/azure-rest-api-specs-pr/blob/64f63169796b004ff32d546e12649097967dc565/specification/policyinsights/resource-manager/Microsoft.PolicyInsights/PolicyInsights/PolicyInsightsApi/Remediation.tsp#L345) — `POST` (action)
    - [`createOrUpdateAtResourceGroup`](https://github.com/Azure/azure-rest-api-specs-pr/blob/64f63169796b004ff32d546e12649097967dc565/specification/policyinsights/resource-manager/Microsoft.PolicyInsights/PolicyInsights/PolicyInsightsApi/Remediation.tsp#L276) — `PUT` (createOrUpdate)
    - [`deleteAtResourceGroup`](https://github.com/Azure/azure-rest-api-specs-pr/blob/64f63169796b004ff32d546e12649097967dc565/specification/policyinsights/resource-manager/Microsoft.PolicyInsights/PolicyInsights/PolicyInsightsApi/Remediation.tsp#L285) — `DELETE` (delete)
    - [`getAtResourceGroup`](https://github.com/Azure/azure-rest-api-specs-pr/blob/64f63169796b004ff32d546e12649097967dc565/specification/policyinsights/resource-manager/Microsoft.PolicyInsights/PolicyInsights/PolicyInsightsApi/Remediation.tsp#L267) — `GET` (read)
    - [`listDeploymentsAtResourceGroup`](https://github.com/Azure/azure-rest-api-specs-pr/blob/64f63169796b004ff32d546e12649097967dc565/specification/policyinsights/resource-manager/Microsoft.PolicyInsights/PolicyInsights/PolicyInsightsApi/Remediation.tsp#L322) — `POST` (action)
    - [`listForManagementGroup`](https://github.com/Azure/azure-rest-api-specs-pr/blob/64f63169796b004ff32d546e12649097967dc565/specification/policyinsights/resource-manager/Microsoft.PolicyInsights/PolicyInsights/PolicyInsightsApi/Remediation.tsp#L151) — `GET` (list)
    - [`listForResource`](https://github.com/Azure/azure-rest-api-specs-pr/blob/64f63169796b004ff32d546e12649097967dc565/specification/policyinsights/resource-manager/Microsoft.PolicyInsights/PolicyInsights/PolicyInsightsApi/Remediation.tsp#L385) — `GET` (list)
    - [`listForResourceGroup`](https://github.com/Azure/azure-rest-api-specs-pr/blob/64f63169796b004ff32d546e12649097967dc565/specification/policyinsights/resource-manager/Microsoft.PolicyInsights/PolicyInsights/PolicyInsightsApi/Remediation.tsp#L296) — `GET` (list)
    - [`listForSubscription`](https://github.com/Azure/azure-rest-api-specs-pr/blob/64f63169796b004ff32d546e12649097967dc565/specification/policyinsights/resource-manager/Microsoft.PolicyInsights/PolicyInsights/PolicyInsightsApi/Remediation.tsp#L206) — `GET` (list)
