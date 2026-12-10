# keyvault › Microsoft.KeyVault/KeyVault

[← summary](../README.md) · [fix guide](../fix-guide.md)

- **TypeSpec project:** [specification/keyvault/resource-manager/Microsoft.KeyVault/KeyVault](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/keyvault/resource-manager/Microsoft.KeyVault/KeyVault)
- **Bicep folders:** `keyvault`
- **TypeSpec issues:** 1 (1 needing work) · **complexity:** 🟢 simple · **via PORO:** 0 fixed, 0 related, 1 rule gap · **Bicep-specific:** 0

| Fix type | Issues | Complexity |
| --- | --- | --- |
| [Register an unregistered resource](#register-resource) | 1 | 🟢 simple |

<a id="register-resource"></a>
## Register an unregistered resource (1)

<a id="register-resource-1"></a>
#### 1. `Microsoft.KeyVault/vaults/accessPolicies`

- **Fix type:** [Register an unregistered resource](../fix-guide.md#register-resource) · size 🟢 simple
- **Verdict:** TypeSpec encoding (API-neutral) — API-neutral resource registration / model association (see the fix). · cause: Resource registration (see the fix type) (PORO `unregistered-resource` (#5842))
- **PORO:** 🕳 PORO pattern, not flagged (rule gap)
- **Bicep api-versions:** 2025-05-01, 2026-02-01, 2026-05-15, 2026-10-01-preview
- **Problem:** TypeSpec declares PUT `updateAccessPolicy` for `Microsoft.KeyVault/vaults/accessPolicies`, but as extra operations on the parent resource `Microsoft.KeyVault/vaults`; resolveArmResources returns no resource of this type.
- **Fix:** Model the child as its own ARM resource (`@parentResource` of the current owner) and move these operations from the parent's interface to the child's `@armResourceOperations` interface (see registration details).
- **Registration details:**
  - Resource model: `Microsoft.KeyVault.VaultAccessPolicyParameters` ([Microsoft.KeyVault/KeyVault/models.tsp:1595](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/keyvault/resource-manager/Microsoft.KeyVault/KeyVault/models.tsp#L1595))
  - Base: TrackedResource; resource-group scoped
  - Type segment: Bicep needs `accessPolicies`; the default from the model name is `vaultAccessPolicyParameters` → set `SegmentName = "accessPolicies"`
  - Key: set `KeyName = "operationKind"` to keep the path parameter (default would be `vaultAccessPolicyParametersName`)
  - Parent: add `@parentResource(Vault)` (`Microsoft.KeyVault/vaults`, already registered)
  - Bicep scopes: readable None; writable ResourceGroup
- **provider-or-resource-operation:** **Not flagged** — Rule gap: provider-or-resource-operation reports nothing for these operations. They are declared with ARM action templates (resource action on `Microsoft.KeyVault/vaults`) using a GET/PUT verb on a resource instance path, which the rule exempts. Registering the resource as described fixes the Bicep issue; extending the rule to flag non-POST action templates would catch this pattern.
- **TypeSpec operations on this type's paths:**
  - PUT `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.KeyVault/vaults/{vaultName}/accessPolicies/{operationKind}` — `updateAccessPolicy` ([Microsoft.KeyVault/KeyVault/Vault.tsp:146](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/keyvault/resource-manager/Microsoft.KeyVault/KeyVault/Vault.tsp#L146)), resolved as `Microsoft.KeyVault/vaults`
- **Bicep:** [keyvault/microsoft.keyvault/2025-05-01](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/keyvault/microsoft.keyvault/2025-05-01/types.md) · [keyvault/microsoft.keyvault/2026-02-01](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/keyvault/microsoft.keyvault/2026-02-01/types.md) · [keyvault/microsoft.keyvault/2026-05-15](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/keyvault/microsoft.keyvault/2026-05-15/types.md) · [keyvault/microsoft.keyvault/2026-10-01-preview](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/keyvault/microsoft.keyvault/2026-10-01-preview/types.md)
