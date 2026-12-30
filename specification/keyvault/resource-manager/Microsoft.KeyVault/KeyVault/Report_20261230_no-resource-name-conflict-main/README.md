# no-resource-name-conflict details

- Spec: `specification/keyvault/resource-manager/Microsoft.KeyVault/KeyVault`
- Source commit: `8d01d9039a4cdac41a988fadce162e867e461248`
- Status: `succeeded-findings`
- Rule: `@azure-tools/typespec-azure-resource-manager/no-resource-name-conflict`
- Operation correlation: `logical-name-and-path`
- [Aggregate report](../../../../../../documentation/typespec-arm-resource-data/Report_20261230_no-resource-name-conflict-main/README.md)
- [Machine-readable diagnostics](diagnostics.json)

## Conflicts

### NRNC-2F73957960E0

**Logical resource name:** `KeysVersions`  
**Diagnostic:** [`specification/keyvault/resource-manager/Microsoft.KeyVault/KeyVault/ManagedHsmKey.tsp:131:3`](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/keyvault/resource-manager/Microsoft.KeyVault/KeyVault/ManagedHsmKey.tsp#L131)  
**Correlation:** `matched`  
**Recommendation (add-template-resource-name):** Give the operation set containing `getVersion` a distinct logical resource name such as `KeysVersionsResourceGroup`. Pass that name through the `ManagedHsmKeyOperationGroupOps.Read` invocation using its `OverrideResourceName` argument, or add a `ResourceName` parameter to the containing interface template `ManagedHsmKeyOperationGroup` and forward it consistently to every lifecycle/list operation for this resource.

**Evidence:**

- `getVersion` is a `GET` read operation at [source](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/keyvault/resource-manager/Microsoft.KeyVault/KeyVault/ManagedHsmKey.tsp#L131).
- It is instantiated from `ManagedHsmKeyOperationGroupOps.Read`.
- It is declared in interface `ManagedHsmKeyOperationGroup` at [source](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/keyvault/resource-manager/Microsoft.KeyVault/KeyVault/ManagedHsmKey.tsp#L128).
- The conflicting operation resolves to `Microsoft.KeyVault/managedHSMs/keys/versions`.

**Conflicting resources and operations:**

- [`Microsoft.KeyVault/managedHSMs/keys/versions`](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/keyvault/resource-manager/Microsoft.KeyVault/KeyVault/ManagedHsmKey.tsp#L14)
  - Scope: resource group scope
  - Resource instance path: `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.KeyVault/managedHSMs/{name}/keys/{keyName}/versions/{keyVersion}`
  - Operations:
    - [`getVersion`](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/keyvault/resource-manager/Microsoft.KeyVault/KeyVault/ManagedHsmKey.tsp#L131) — `GET` (read)
    - [`listVersions`](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/keyvault/resource-manager/Microsoft.KeyVault/KeyVault/ManagedHsmKey.tsp#L140) — `GET` (list)
- [`Microsoft.KeyVault/vaults/keys/versions`](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/keyvault/resource-manager/Microsoft.KeyVault/KeyVault/Key.tsp#L14)
  - Scope: resource group scope
  - Resource instance path: `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.KeyVault/vaults/{vaultName}/keys/{keyName}/versions/{keyVersion}`
  - Operations:
    - [`getVersion`](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/keyvault/resource-manager/Microsoft.KeyVault/KeyVault/Key.tsp#L133) — `GET` (read)
    - [`listVersions`](https://github.com/Azure/azure-rest-api-specs/blob/8d01d9039a4cdac41a988fadce162e867e461248/specification/keyvault/resource-manager/Microsoft.KeyVault/KeyVault/Key.tsp#L139) — `GET` (list)
