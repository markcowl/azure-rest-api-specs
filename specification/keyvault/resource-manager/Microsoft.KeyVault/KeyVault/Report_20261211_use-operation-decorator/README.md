# use-operation-decorator details

- Spec: `specification/keyvault/resource-manager/Microsoft.KeyVault/KeyVault`
- Source commit: `4cc015901d05fa33f72a4c24f0fcd6b1ba441e64`
- Status: `succeeded-findings`
- Rule: `@azure-tools/typespec-azure-resource-manager/use-operation-decorator`
- Operation correlation: `semantic-operation-identity`
- [Aggregate report](../../../../../../documentation/typespec-arm-resource-data/Report_20261211_use-operation-decorator/README.md)
- [Machine-readable diagnostics](diagnostics.json)

## Findings

### UOD-B1E85E76D651458B

**Operation:** [`Microsoft.KeyVault.Vaults.updateAccessPolicy`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/keyvault/resource-manager/Microsoft.KeyVault/KeyVault/Vault.tsp#L146)  
**Location:** [`specification/keyvault/resource-manager/Microsoft.KeyVault/KeyVault/Vault.tsp:146:3`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/keyvault/resource-manager/Microsoft.KeyVault/KeyVault/Vault.tsp#L146)  
**HTTP:** `PUT /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.KeyVault/vaults/{vaultName}/accessPolicies/{operationKind}`  
**Diagnostic (warning, invalid-operation-type):** Resource PUT operation decorator @legacyResourceOperation must use operationType "createOrUpdate".  
**Correlation:** `matched`  
**Recommendation (correct-generic-operation-type):** If the resource classification and HTTP verb are intended, correct operationType on `@legacyResourceOperation` to `"createOrUpdate"`. Choose the value matching actual semantics (GET permits read, list, or action), retain the exact resource model arguments, and inspect inherited template registrations. Do not add a public decorator alone: every generic decorator's operationType is checked. The suggested remediation has not been validated.

**Evidence:**

- The semantic operation resolves to `PUT /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.KeyVault/vaults/{vaultName}/accessPolicies/{operationKind}`.
- The rule classified this operation as resource-shaped using decorators and parameter metadata. This is not proof of intended scope; classification requires review.
- The diagnostic reports HTTP verb `PUT`.
- 1 resolved resource record(s) contain the exact semantic operation.

**Correlated resource records and operations:**

- [`Microsoft.KeyVault/vaults`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/keyvault/resource-manager/Microsoft.KeyVault/KeyVault/Vault.tsp#L14)
  - Scope: resource group scope
  - Resource instance path: `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.KeyVault/vaults/{vaultName}`
  - Operations:
    - [`createOrUpdate`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/keyvault/resource-manager/Microsoft.KeyVault/KeyVault/Vault.tsp#L79) — `PUT` (createOrUpdate)
    - [`delete`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/keyvault/resource-manager/Microsoft.KeyVault/KeyVault/Vault.tsp#L106) — `DELETE` (delete)
    - [`get`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/keyvault/resource-manager/Microsoft.KeyVault/KeyVault/Vault.tsp#L74) — `GET` (read)
    - [`listByResourceGroup`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/keyvault/resource-manager/Microsoft.KeyVault/KeyVault/Vault.tsp#L111) — `GET` (list)
    - [`listBySubscription`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/keyvault/resource-manager/Microsoft.KeyVault/KeyVault/Vault.tsp#L126) — `GET` (list)
    - [`listByVault`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/keyvault/resource-manager/Microsoft.KeyVault/KeyVault/Vault.tsp#L155) — `GET` (action)
    - [`update`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/keyvault/resource-manager/Microsoft.KeyVault/KeyVault/Vault.tsp#L95) — `PATCH` (update)
    - [`updateAccessPolicy`](https://github.com/Azure/azure-rest-api-specs/blob/4cc015901d05fa33f72a4c24f0fcd6b1ba441e64/specification/keyvault/resource-manager/Microsoft.KeyVault/KeyVault/Vault.tsp#L141) — `PUT` (action)
