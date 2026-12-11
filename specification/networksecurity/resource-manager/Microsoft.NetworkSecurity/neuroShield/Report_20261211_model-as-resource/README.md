# model-as-resource details

- Spec: `specification/networksecurity/resource-manager/Microsoft.NetworkSecurity/neuroShield`
- Source commit: `9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f`
- Status: `succeeded-findings`
- Rule: `@azure-tools/typespec-azure-resource-manager/model-as-resource`
- Operation correlation: `semantic-operation-identity`
- [Aggregate report](../../../../../../documentation/typespec-arm-resource-data/Report_20261211_model-as-resource/README.md)
- [Machine-readable diagnostics](diagnostics.json)

## Findings

### MAR-26571D601F3F0C2F

**Operation:** [`NeuroShield.Management.NeuroShieldFindings.listByNeuroShield`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/networksecurity/resource-manager/Microsoft.NetworkSecurity/neuroShield/NeuroShieldFinding.tsp#L52)  
**Location:** [`specification/networksecurity/resource-manager/Microsoft.NetworkSecurity/neuroShield/NeuroShieldFinding.tsp:52:3`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/networksecurity/resource-manager/Microsoft.NetworkSecurity/neuroShield/NeuroShieldFinding.tsp#L52)  
**HTTP:** `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.NetworkSecurity/neuroShields/{neuroShieldName}/findings`  
**Diagnostic (warning, model-as-resource):** This GET operation looks like a resource operation. Use @armResourceList or the corresponding standard ARM resource operation template instead of an action or unregistered operation.  
**Correlation:** `matched`  
**Recommendation (correct-resource-operation-decorator):** Review whether this operation is intended to be a resource lifecycle or list operation. If so, use `@armResourceList` with the exact appropriate registered resource model, or use a matching standard ARM resource operation template. If it is genuinely an action, preserve its current route and HTTP verb and review whether the inferred resource shape is intentional; changing the verb is not an automatic fix. The suggested remediation has not been validated.

**Evidence:**

- The semantic operation resolves to `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.NetworkSecurity/neuroShields/{neuroShieldName}/findings`.
- The rule classified this operation as resource-shaped using decorators and parameter metadata. This is not proof of intended scope; classification requires review.
- The diagnostic reports HTTP verb `GET`.
- The rule recommends `@armResourceList` from the matched route and response shape.
- 1 resolved resource record(s) contain the exact semantic operation.

**Correlated resource records and operations:**

- [`Microsoft.NetworkSecurity/neuroShields`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/networksecurity/resource-manager/Microsoft.NetworkSecurity/neuroShield/models.tsp#L190)
  - Scope: resource group scope
  - Resource instance path: `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.NetworkSecurity/neuroShields/{neuroShieldName}`
  - Operations:
    - [`createOrUpdate`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/networksecurity/resource-manager/Microsoft.NetworkSecurity/neuroShield/NeuroShield.tsp#L28) — `PUT` (createOrUpdate)
    - [`delete`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/networksecurity/resource-manager/Microsoft.NetworkSecurity/neuroShield/NeuroShield.tsp#L64) — `DELETE` (delete)
    - [`get`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/networksecurity/resource-manager/Microsoft.NetworkSecurity/neuroShield/NeuroShield.tsp#L17) — `GET` (read)
    - [`listByNeuroShield`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/networksecurity/resource-manager/Microsoft.NetworkSecurity/neuroShield/NeuroShieldFinding.tsp#L44) — `GET` (action)
    - [`listByNeuroShield`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/networksecurity/resource-manager/Microsoft.NetworkSecurity/neuroShield/NeuroShieldMitigation.tsp#L44) — `GET` (action)
    - [`listByResourceGroup`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/networksecurity/resource-manager/Microsoft.NetworkSecurity/neuroShield/NeuroShield.tsp#L73) — `GET` (list)
    - [`listBySubscription`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/networksecurity/resource-manager/Microsoft.NetworkSecurity/neuroShield/NeuroShield.tsp#L83) — `GET` (list)
    - [`update`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/networksecurity/resource-manager/Microsoft.NetworkSecurity/neuroShield/NeuroShield.tsp#L46) — `PATCH` (update)

### MAR-B73DDEC64826D3C5

**Operation:** [`NeuroShield.Management.NeuroShieldMitigations.listByNeuroShield`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/networksecurity/resource-manager/Microsoft.NetworkSecurity/neuroShield/NeuroShieldMitigation.tsp#L52)  
**Location:** [`specification/networksecurity/resource-manager/Microsoft.NetworkSecurity/neuroShield/NeuroShieldMitigation.tsp:52:3`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/networksecurity/resource-manager/Microsoft.NetworkSecurity/neuroShield/NeuroShieldMitigation.tsp#L52)  
**HTTP:** `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.NetworkSecurity/neuroShields/{neuroShieldName}/mitigations`  
**Diagnostic (warning, model-as-resource):** This GET operation looks like a resource operation. Use @armResourceList or the corresponding standard ARM resource operation template instead of an action or unregistered operation.  
**Correlation:** `matched`  
**Recommendation (correct-resource-operation-decorator):** Review whether this operation is intended to be a resource lifecycle or list operation. If so, use `@armResourceList` with the exact appropriate registered resource model, or use a matching standard ARM resource operation template. If it is genuinely an action, preserve its current route and HTTP verb and review whether the inferred resource shape is intentional; changing the verb is not an automatic fix. The suggested remediation has not been validated.

**Evidence:**

- The semantic operation resolves to `GET /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.NetworkSecurity/neuroShields/{neuroShieldName}/mitigations`.
- The rule classified this operation as resource-shaped using decorators and parameter metadata. This is not proof of intended scope; classification requires review.
- The diagnostic reports HTTP verb `GET`.
- The rule recommends `@armResourceList` from the matched route and response shape.
- 1 resolved resource record(s) contain the exact semantic operation.

**Correlated resource records and operations:**

- [`Microsoft.NetworkSecurity/neuroShields`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/networksecurity/resource-manager/Microsoft.NetworkSecurity/neuroShield/models.tsp#L190)
  - Scope: resource group scope
  - Resource instance path: `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.NetworkSecurity/neuroShields/{neuroShieldName}`
  - Operations:
    - [`createOrUpdate`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/networksecurity/resource-manager/Microsoft.NetworkSecurity/neuroShield/NeuroShield.tsp#L28) — `PUT` (createOrUpdate)
    - [`delete`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/networksecurity/resource-manager/Microsoft.NetworkSecurity/neuroShield/NeuroShield.tsp#L64) — `DELETE` (delete)
    - [`get`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/networksecurity/resource-manager/Microsoft.NetworkSecurity/neuroShield/NeuroShield.tsp#L17) — `GET` (read)
    - [`listByNeuroShield`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/networksecurity/resource-manager/Microsoft.NetworkSecurity/neuroShield/NeuroShieldFinding.tsp#L44) — `GET` (action)
    - [`listByNeuroShield`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/networksecurity/resource-manager/Microsoft.NetworkSecurity/neuroShield/NeuroShieldMitigation.tsp#L44) — `GET` (action)
    - [`listByResourceGroup`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/networksecurity/resource-manager/Microsoft.NetworkSecurity/neuroShield/NeuroShield.tsp#L73) — `GET` (list)
    - [`listBySubscription`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/networksecurity/resource-manager/Microsoft.NetworkSecurity/neuroShield/NeuroShield.tsp#L83) — `GET` (list)
    - [`update`](https://github.com/Azure/azure-rest-api-specs/blob/9dbb58b1e5d96ed1fb3e9df7ca3a8defbfea4c3f/specification/networksecurity/resource-manager/Microsoft.NetworkSecurity/neuroShield/NeuroShield.tsp#L46) — `PATCH` (update)
