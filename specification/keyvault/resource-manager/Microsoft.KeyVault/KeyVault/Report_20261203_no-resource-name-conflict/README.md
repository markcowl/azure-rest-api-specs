# no-resource-name-conflict details

- Spec: `specification/keyvault/resource-manager/Microsoft.KeyVault/KeyVault`
- Source commit: `5b9885a4607421359d9ee65968e7f632f8b7cb3d`
- [Aggregate report](../../../../../../documentation/typespec-arm-resource-data/Report_20261203_no-resource-name-conflict/README.md)
- [Machine-readable diagnostics](diagnostics.json)

## Conflicts

### NRNC-673CE84E235F

**Logical resource name:** `KeysVersions`  
**Diagnostic:** [`specification/keyvault/resource-manager/Microsoft.KeyVault/KeyVault/ManagedHsmKey.tsp:127:3`](https://github.com/Azure/azure-rest-api-specs/blob/5b9885a4607421359d9ee65968e7f632f8b7cb3d/specification/keyvault/resource-manager/Microsoft.KeyVault/KeyVault/ManagedHsmKey.tsp#L127)  
**Correlation:** `matched`  
**Recommendation (add-template-resource-name):** Give the operation set containing `getVersion` a distinct logical resource name such as `KeysVersionsResourceGroup`. Pass that name through the `ManagedHsmKeyOperationGroupOps.Read` invocation using its `OverrideResourceName` argument, or add a `ResourceName` parameter to the containing interface template `ManagedHsmKeyOperationGroup` and forward it consistently to every lifecycle/list operation for this resource.
**Implementation group:** `NRNC-GROUP-5C41EC1846C9`  
**Change safety:** `design-judgment` - The change affects a shared interface/template or resource grouping and requires review of all operations instantiated from it.

**Evidence:**

- `getVersion` is a `GET` read operation at [source](https://github.com/Azure/azure-rest-api-specs/blob/5b9885a4607421359d9ee65968e7f632f8b7cb3d/specification/keyvault/resource-manager/Microsoft.KeyVault/KeyVault/ManagedHsmKey.tsp#L127).
- It is instantiated from `ManagedHsmKeyOperationGroupOps.Read`.
- It is declared in interface `ManagedHsmKeyOperationGroup` at [source](https://github.com/Azure/azure-rest-api-specs/blob/5b9885a4607421359d9ee65968e7f632f8b7cb3d/specification/keyvault/resource-manager/Microsoft.KeyVault/KeyVault/ManagedHsmKey.tsp#L124).
- The conflicting operation resolves to `Microsoft.KeyVault/managedHSMs/keys/versions`.

**Conflicting resources and operations:**

- [`Microsoft.KeyVault/managedHSMs/keys/versions`](https://github.com/Azure/azure-rest-api-specs/blob/5b9885a4607421359d9ee65968e7f632f8b7cb3d/specification/keyvault/resource-manager/Microsoft.KeyVault/KeyVault/ManagedHsmKey.tsp#L14)
  - Scope: resource group scope
  - Resource instance path: `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.KeyVault/managedHSMs/{name}/keys/{keyName}/versions/{keyVersion}`
  - Operations:
    - [`getVersion`](https://github.com/Azure/azure-rest-api-specs/blob/5b9885a4607421359d9ee65968e7f632f8b7cb3d/specification/keyvault/resource-manager/Microsoft.KeyVault/KeyVault/ManagedHsmKey.tsp#L127) — `GET` (read)
    - [`listVersions`](https://github.com/Azure/azure-rest-api-specs/blob/5b9885a4607421359d9ee65968e7f632f8b7cb3d/specification/keyvault/resource-manager/Microsoft.KeyVault/KeyVault/ManagedHsmKey.tsp#L135) — `GET` (list)
- [`Microsoft.KeyVault/vaults/keys/versions`](https://github.com/Azure/azure-rest-api-specs/blob/5b9885a4607421359d9ee65968e7f632f8b7cb3d/specification/keyvault/resource-manager/Microsoft.KeyVault/KeyVault/Key.tsp#L14)
  - Scope: resource group scope
  - Resource instance path: `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.KeyVault/vaults/{vaultName}/keys/{keyName}/versions/{keyVersion}`
  - Operations:
    - [`getVersion`](https://github.com/Azure/azure-rest-api-specs/blob/5b9885a4607421359d9ee65968e7f632f8b7cb3d/specification/keyvault/resource-manager/Microsoft.KeyVault/KeyVault/Key.tsp#L127) — `GET` (read)
    - [`listVersions`](https://github.com/Azure/azure-rest-api-specs/blob/5b9885a4607421359d9ee65968e7f632f8b7cb3d/specification/keyvault/resource-manager/Microsoft.KeyVault/KeyVault/Key.tsp#L132) — `GET` (list)
**Expected wire/API invariants:**

- Preserve every existing HTTP route and API version.
- Preserve request and response schemas, status codes, and long-running-operation behavior.
- Preserve each operation's existing HTTP verb; change only logical ARM resource naming or grouping metadata.

**Targeted validation:**

- `pnpm exec tsp compile "specification/keyvault/resource-manager/Microsoft.KeyVault/KeyVault/main.tsp" --no-emit`
- `node eng/tools/typespec-arm-resource-data/cmd/typespec-arm-resource-data.js --project "specification/keyvault/resource-manager/Microsoft.KeyVault/KeyVault" --source-ref 5b9885a4607421359d9ee65968e7f632f8b7cb3d --tool-source-commit 45c0afe6a7ea98e18f69cce8264e5927f1ef6e94 --report-directory Report_20261203_no-resource-name-conflict --timeout 300`
