# dataprotection › Microsoft.DataProtection/DataProtection

[← summary](../README.md) · [fix guide](../fix-guide.md)

- **TypeSpec project:** [specification/dataprotection/resource-manager/Microsoft.DataProtection/DataProtection](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/dataprotection/resource-manager/Microsoft.DataProtection/DataProtection)
- **Bicep folders:** `dataprotection`
- **TypeSpec issues:** 9 (9 needing work) · **complexity:** 🟢 simple · **via PORO:** 6 fixed, 0 related, 0 rule gap · **Bicep-specific:** 3

| Fix type | Issues | Complexity |
| --- | --- | --- |
| [Register an unregistered resource](#register-resource) | 6 | 🟢 simple |
| [list* function not a resource action](#list-function) | 3 | 🟢 simple |

<a id="register-resource"></a>
## Register an unregistered resource (6)

<a id="register-resource-1"></a>
#### 1. `Microsoft.DataProtection/resourceGuards/deleteProtectedItemRequests`

- **Fix type:** [Register an unregistered resource](../fix-guide.md#register-resource) · size 🟢 simple
- **Verdict:** TypeSpec encoding (API-neutral) — API-neutral resource registration / model association (see the fix). · cause: Resource registration (see the fix type) (PORO `unregistered-resource` (#5842))
- **PORO:** ✅ fixed by resolving a PORO violation
- **Bicep api-versions:** 2025-07-01, 2025-09-01, 2026-03-01, 2026-04-01-preview, 2026-06-01, 2026-07-01, 2026-08-31-preview
- **Problem:** TypeSpec declares GET `getDefaultDeleteProtectedItemRequestsObject` for `Microsoft.DataProtection/resourceGuards/deleteProtectedItemRequests`, but as not attached to any resource; resolveArmResources returns no resource of this type.
- **Fix:** Register the response model as an ARM resource and declare these operations with ARM resource operation templates on its interface; set the segment to `deleteProtectedItemRequests` (the default from the model name would be `dppBaseResources`) (see registration details).
- **Registration details:**
  - Resource model: `Microsoft.DataProtection.DppBaseResource` ([Microsoft.DataProtection/DataProtection/DppBaseResource.tsp:23](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/dataprotection/resource-manager/Microsoft.DataProtection/DataProtection/DppBaseResource.tsp#L23))
  - Base: ProxyResource; resource-group scoped
  - Type segment: Bicep needs `deleteProtectedItemRequests`; the default from the model name is `dppBaseResources` → set `SegmentName = "deleteProtectedItemRequests"`
  - Key: the model already declares `requestName`, matching the path parameter ✓
  - Parent: model already declares `@parentResource(ResourceGuardResource)` (`Microsoft.DataProtection/resourceGuards`) ✓
  - Bicep scopes: readable ResourceGroup; writable None
- **provider-or-resource-operation:** **Yes** — Yes, if resolved by registering the resource; set the segment to `deleteProtectedItemRequests` (the default from the model name would be `dppBaseResources`).
  - [PORO-20A2D3CAF797001E](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/dataprotection/resource-manager/Microsoft.DataProtection/DataProtection/DppBaseResource.tsp#L257) `unregistered-resource` on GET `getDeleteProtectedItemRequestsObjects`
  - [PORO-4C1233429B015250](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/dataprotection/resource-manager/Microsoft.DataProtection/DataProtection/DppBaseResource.tsp#L248) `unregistered-resource` on GET `getDefaultDeleteProtectedItemRequestsObject`
- **TypeSpec operations on this type's paths:**
  - GET `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DataProtection/resourceGuards/{resourceGuardsName}/deleteProtectedItemRequests/{requestName}` — `getDefaultDeleteProtectedItemRequestsObject` ([Microsoft.DataProtection/DataProtection/DppBaseResource.tsp:248](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/dataprotection/resource-manager/Microsoft.DataProtection/DataProtection/DppBaseResource.tsp#L248)), resolved as **not in resolver output**
  - GET `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DataProtection/resourceGuards/{resourceGuardsName}/deleteProtectedItemRequests` — `getDeleteProtectedItemRequestsObjects` ([Microsoft.DataProtection/DataProtection/DppBaseResource.tsp:257](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/dataprotection/resource-manager/Microsoft.DataProtection/DataProtection/DppBaseResource.tsp#L257)), resolved as **not in resolver output**
- **Bicep:** [dataprotection/microsoft.dataprotection/2025-07-01](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/dataprotection/microsoft.dataprotection/2025-07-01/types.md) · [dataprotection/microsoft.dataprotection/2025-09-01](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/dataprotection/microsoft.dataprotection/2025-09-01/types.md) · [dataprotection/microsoft.dataprotection/2026-03-01](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/dataprotection/microsoft.dataprotection/2026-03-01/types.md) · [dataprotection/microsoft.dataprotection/2026-04-01-preview](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/dataprotection/microsoft.dataprotection/2026-04-01-preview/types.md) · [dataprotection/microsoft.dataprotection/2026-06-01](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/dataprotection/microsoft.dataprotection/2026-06-01/types.md) · [dataprotection/microsoft.dataprotection/2026-07-01](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/dataprotection/microsoft.dataprotection/2026-07-01/types.md) · [dataprotection/microsoft.dataprotection/2026-08-31-preview](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/dataprotection/microsoft.dataprotection/2026-08-31-preview/types.md)

<a id="register-resource-2"></a>
#### 2. `Microsoft.DataProtection/resourceGuards/deleteResourceGuardProxyRequests`

- **Fix type:** [Register an unregistered resource](../fix-guide.md#register-resource) · size 🟢 simple
- **Verdict:** TypeSpec encoding (API-neutral) — API-neutral resource registration / model association (see the fix). · cause: Resource registration (see the fix type) (PORO `unregistered-resource` (#5842))
- **PORO:** ✅ fixed by resolving a PORO violation
- **Bicep api-versions:** 2025-07-01, 2025-09-01, 2026-03-01, 2026-04-01-preview, 2026-06-01, 2026-07-01, 2026-08-31-preview
- **Problem:** TypeSpec declares GET `getDefaultDeleteResourceGuardProxyRequestsObject` for `Microsoft.DataProtection/resourceGuards/deleteResourceGuardProxyRequests`, but as not attached to any resource; resolveArmResources returns no resource of this type.
- **Fix:** Register the response model as an ARM resource and declare these operations with ARM resource operation templates on its interface; set the segment to `deleteResourceGuardProxyRequests` (the default from the model name would be `dppBaseResources`) (see registration details).
- **Registration details:**
  - Resource model: `Microsoft.DataProtection.DppBaseResource` ([Microsoft.DataProtection/DataProtection/DppBaseResource.tsp:23](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/dataprotection/resource-manager/Microsoft.DataProtection/DataProtection/DppBaseResource.tsp#L23))
  - Base: ProxyResource; resource-group scoped
  - Type segment: Bicep needs `deleteResourceGuardProxyRequests`; the default from the model name is `dppBaseResources` → set `SegmentName = "deleteResourceGuardProxyRequests"`
  - Key: the model already declares `requestName`, matching the path parameter ✓
  - Parent: model already declares `@parentResource(ResourceGuardResource)` (`Microsoft.DataProtection/resourceGuards`) ✓
  - Bicep scopes: readable ResourceGroup; writable None
- **provider-or-resource-operation:** **Yes** — Yes, if resolved by registering the resource; set the segment to `deleteResourceGuardProxyRequests` (the default from the model name would be `dppBaseResources`).
  - [PORO-0963E2FE19CC898E](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/dataprotection/resource-manager/Microsoft.DataProtection/DataProtection/DppBaseResource.tsp#L91) `unregistered-resource` on GET `getDeleteResourceGuardProxyRequestsObjects`
  - [PORO-CBCA30B975A5F5B8](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/dataprotection/resource-manager/Microsoft.DataProtection/DataProtection/DppBaseResource.tsp#L82) `unregistered-resource` on GET `getDefaultDeleteResourceGuardProxyRequestsObject`
- **TypeSpec operations on this type's paths:**
  - GET `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DataProtection/resourceGuards/{resourceGuardsName}/deleteResourceGuardProxyRequests/{requestName}` — `getDefaultDeleteResourceGuardProxyRequestsObject` ([Microsoft.DataProtection/DataProtection/DppBaseResource.tsp:82](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/dataprotection/resource-manager/Microsoft.DataProtection/DataProtection/DppBaseResource.tsp#L82)), resolved as **not in resolver output**
  - GET `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DataProtection/resourceGuards/{resourceGuardsName}/deleteResourceGuardProxyRequests` — `getDeleteResourceGuardProxyRequestsObjects` ([Microsoft.DataProtection/DataProtection/DppBaseResource.tsp:91](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/dataprotection/resource-manager/Microsoft.DataProtection/DataProtection/DppBaseResource.tsp#L91)), resolved as **not in resolver output**
- **Bicep:** [dataprotection/microsoft.dataprotection/2025-07-01](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/dataprotection/microsoft.dataprotection/2025-07-01/types.md) · [dataprotection/microsoft.dataprotection/2025-09-01](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/dataprotection/microsoft.dataprotection/2025-09-01/types.md) · [dataprotection/microsoft.dataprotection/2026-03-01](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/dataprotection/microsoft.dataprotection/2026-03-01/types.md) · [dataprotection/microsoft.dataprotection/2026-04-01-preview](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/dataprotection/microsoft.dataprotection/2026-04-01-preview/types.md) · [dataprotection/microsoft.dataprotection/2026-06-01](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/dataprotection/microsoft.dataprotection/2026-06-01/types.md) · [dataprotection/microsoft.dataprotection/2026-07-01](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/dataprotection/microsoft.dataprotection/2026-07-01/types.md) · [dataprotection/microsoft.dataprotection/2026-08-31-preview](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/dataprotection/microsoft.dataprotection/2026-08-31-preview/types.md)

<a id="register-resource-3"></a>
#### 3. `Microsoft.DataProtection/resourceGuards/disableSoftDeleteRequests`

- **Fix type:** [Register an unregistered resource](../fix-guide.md#register-resource) · size 🟢 simple
- **Verdict:** TypeSpec encoding (API-neutral) — API-neutral resource registration / model association (see the fix). · cause: Resource registration (see the fix type) (PORO `unregistered-resource` (#5842))
- **PORO:** ✅ fixed by resolving a PORO violation
- **Bicep api-versions:** 2025-07-01, 2025-09-01, 2026-03-01, 2026-04-01-preview, 2026-06-01, 2026-07-01, 2026-08-31-preview
- **Problem:** TypeSpec declares GET `getDefaultDisableSoftDeleteRequestsObject` for `Microsoft.DataProtection/resourceGuards/disableSoftDeleteRequests`, but as not attached to any resource; resolveArmResources returns no resource of this type.
- **Fix:** Register the response model as an ARM resource and declare these operations with ARM resource operation templates on its interface; set the segment to `disableSoftDeleteRequests` (the default from the model name would be `dppBaseResources`) (see registration details).
- **Registration details:**
  - Resource model: `Microsoft.DataProtection.DppBaseResource` ([Microsoft.DataProtection/DataProtection/DppBaseResource.tsp:23](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/dataprotection/resource-manager/Microsoft.DataProtection/DataProtection/DppBaseResource.tsp#L23))
  - Base: ProxyResource; resource-group scoped
  - Type segment: Bicep needs `disableSoftDeleteRequests`; the default from the model name is `dppBaseResources` → set `SegmentName = "disableSoftDeleteRequests"`
  - Key: the model already declares `requestName`, matching the path parameter ✓
  - Parent: model already declares `@parentResource(ResourceGuardResource)` (`Microsoft.DataProtection/resourceGuards`) ✓
  - Bicep scopes: readable ResourceGroup; writable None
- **provider-or-resource-operation:** **Yes** — Yes, if resolved by registering the resource; set the segment to `disableSoftDeleteRequests` (the default from the model name would be `dppBaseResources`).
  - [PORO-A2BA82F47FB18550](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/dataprotection/resource-manager/Microsoft.DataProtection/DataProtection/DppBaseResource.tsp#L204) `unregistered-resource` on GET `getDisableSoftDeleteRequestsObjects`
  - [PORO-B31928197514A387](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/dataprotection/resource-manager/Microsoft.DataProtection/DataProtection/DppBaseResource.tsp#L195) `unregistered-resource` on GET `getDefaultDisableSoftDeleteRequestsObject`
- **TypeSpec operations on this type's paths:**
  - GET `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DataProtection/resourceGuards/{resourceGuardsName}/disableSoftDeleteRequests/{requestName}` — `getDefaultDisableSoftDeleteRequestsObject` ([Microsoft.DataProtection/DataProtection/DppBaseResource.tsp:195](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/dataprotection/resource-manager/Microsoft.DataProtection/DataProtection/DppBaseResource.tsp#L195)), resolved as **not in resolver output**
  - GET `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DataProtection/resourceGuards/{resourceGuardsName}/disableSoftDeleteRequests` — `getDisableSoftDeleteRequestsObjects` ([Microsoft.DataProtection/DataProtection/DppBaseResource.tsp:204](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/dataprotection/resource-manager/Microsoft.DataProtection/DataProtection/DppBaseResource.tsp#L204)), resolved as **not in resolver output**
- **Bicep:** [dataprotection/microsoft.dataprotection/2025-07-01](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/dataprotection/microsoft.dataprotection/2025-07-01/types.md) · [dataprotection/microsoft.dataprotection/2025-09-01](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/dataprotection/microsoft.dataprotection/2025-09-01/types.md) · [dataprotection/microsoft.dataprotection/2026-03-01](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/dataprotection/microsoft.dataprotection/2026-03-01/types.md) · [dataprotection/microsoft.dataprotection/2026-04-01-preview](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/dataprotection/microsoft.dataprotection/2026-04-01-preview/types.md) · [dataprotection/microsoft.dataprotection/2026-06-01](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/dataprotection/microsoft.dataprotection/2026-06-01/types.md) · [dataprotection/microsoft.dataprotection/2026-07-01](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/dataprotection/microsoft.dataprotection/2026-07-01/types.md) · [dataprotection/microsoft.dataprotection/2026-08-31-preview](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/dataprotection/microsoft.dataprotection/2026-08-31-preview/types.md)

<a id="register-resource-4"></a>
#### 4. `Microsoft.DataProtection/resourceGuards/getBackupSecurityPINRequests`

- **Fix type:** [Register an unregistered resource](../fix-guide.md#register-resource) · size 🟢 simple
- **Verdict:** TypeSpec encoding (API-neutral) — API-neutral resource registration / model association (see the fix). · cause: Resource registration (see the fix type) (PORO `unregistered-resource` (#5842))
- **PORO:** ✅ fixed by resolving a PORO violation
- **Bicep api-versions:** 2025-07-01, 2025-09-01, 2026-03-01, 2026-04-01-preview, 2026-06-01, 2026-07-01, 2026-08-31-preview
- **Problem:** TypeSpec declares GET `getDefaultBackupSecurityPINRequestsObject` for `Microsoft.DataProtection/resourceGuards/getBackupSecurityPINRequests`, but as not attached to any resource; resolveArmResources returns no resource of this type.
- **Fix:** Register the response model as an ARM resource and declare these operations with ARM resource operation templates on its interface; set the segment to `getBackupSecurityPINRequests` (the default from the model name would be `dppBaseResources`) (see registration details).
- **Registration details:**
  - Resource model: `Microsoft.DataProtection.DppBaseResource` ([Microsoft.DataProtection/DataProtection/DppBaseResource.tsp:23](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/dataprotection/resource-manager/Microsoft.DataProtection/DataProtection/DppBaseResource.tsp#L23))
  - Base: ProxyResource; resource-group scoped
  - Type segment: Bicep needs `getBackupSecurityPINRequests`; the default from the model name is `dppBaseResources` → set `SegmentName = "getBackupSecurityPINRequests"`
  - Key: the model already declares `requestName`, matching the path parameter ✓
  - Parent: model already declares `@parentResource(ResourceGuardResource)` (`Microsoft.DataProtection/resourceGuards`) ✓
  - Bicep scopes: readable ResourceGroup; writable None
- **provider-or-resource-operation:** **Yes** — Yes, if resolved by registering the resource; set the segment to `getBackupSecurityPINRequests` (the default from the model name would be `dppBaseResources`).
  - [PORO-42E74BB17D26ECFB](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/dataprotection/resource-manager/Microsoft.DataProtection/DataProtection/DppBaseResource.tsp#L267) `unregistered-resource` on GET `getDefaultBackupSecurityPINRequestsObject`
  - [PORO-6461BB08471B1125](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/dataprotection/resource-manager/Microsoft.DataProtection/DataProtection/DppBaseResource.tsp#L277) `unregistered-resource` on GET `getBackupSecurityPINRequestsObjects`
- **TypeSpec operations on this type's paths:**
  - GET `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DataProtection/resourceGuards/{resourceGuardsName}/getBackupSecurityPINRequests/{requestName}` — `getDefaultBackupSecurityPINRequestsObject` ([Microsoft.DataProtection/DataProtection/DppBaseResource.tsp:267](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/dataprotection/resource-manager/Microsoft.DataProtection/DataProtection/DppBaseResource.tsp#L267)), resolved as **not in resolver output**
  - GET `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DataProtection/resourceGuards/{resourceGuardsName}/getBackupSecurityPINRequests` — `getBackupSecurityPINRequestsObjects` ([Microsoft.DataProtection/DataProtection/DppBaseResource.tsp:277](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/dataprotection/resource-manager/Microsoft.DataProtection/DataProtection/DppBaseResource.tsp#L277)), resolved as **not in resolver output**
- **Bicep:** [dataprotection/microsoft.dataprotection/2025-07-01](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/dataprotection/microsoft.dataprotection/2025-07-01/types.md) · [dataprotection/microsoft.dataprotection/2025-09-01](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/dataprotection/microsoft.dataprotection/2025-09-01/types.md) · [dataprotection/microsoft.dataprotection/2026-03-01](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/dataprotection/microsoft.dataprotection/2026-03-01/types.md) · [dataprotection/microsoft.dataprotection/2026-04-01-preview](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/dataprotection/microsoft.dataprotection/2026-04-01-preview/types.md) · [dataprotection/microsoft.dataprotection/2026-06-01](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/dataprotection/microsoft.dataprotection/2026-06-01/types.md) · [dataprotection/microsoft.dataprotection/2026-07-01](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/dataprotection/microsoft.dataprotection/2026-07-01/types.md) · [dataprotection/microsoft.dataprotection/2026-08-31-preview](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/dataprotection/microsoft.dataprotection/2026-08-31-preview/types.md)

<a id="register-resource-5"></a>
#### 5. `Microsoft.DataProtection/resourceGuards/updateProtectedItemRequests`

- **Fix type:** [Register an unregistered resource](../fix-guide.md#register-resource) · size 🟢 simple
- **Verdict:** TypeSpec encoding (API-neutral) — API-neutral resource registration / model association (see the fix). · cause: Resource registration (see the fix type) (PORO `unregistered-resource` (#5842))
- **PORO:** ✅ fixed by resolving a PORO violation
- **Bicep api-versions:** 2025-07-01, 2025-09-01, 2026-03-01, 2026-04-01-preview, 2026-06-01, 2026-07-01, 2026-08-31-preview
- **Problem:** TypeSpec declares GET `getDefaultUpdateProtectedItemRequestsObject` for `Microsoft.DataProtection/resourceGuards/updateProtectedItemRequests`, but as not attached to any resource; resolveArmResources returns no resource of this type.
- **Fix:** Register the response model as an ARM resource and declare these operations with ARM resource operation templates on its interface; set the segment to `updateProtectedItemRequests` (the default from the model name would be `dppBaseResources`) (see registration details).
- **Registration details:**
  - Resource model: `Microsoft.DataProtection.DppBaseResource` ([Microsoft.DataProtection/DataProtection/DppBaseResource.tsp:23](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/dataprotection/resource-manager/Microsoft.DataProtection/DataProtection/DppBaseResource.tsp#L23))
  - Base: ProxyResource; resource-group scoped
  - Type segment: Bicep needs `updateProtectedItemRequests`; the default from the model name is `dppBaseResources` → set `SegmentName = "updateProtectedItemRequests"`
  - Key: the model already declares `requestName`, matching the path parameter ✓
  - Parent: model already declares `@parentResource(ResourceGuardResource)` (`Microsoft.DataProtection/resourceGuards`) ✓
  - Bicep scopes: readable ResourceGroup; writable None
- **provider-or-resource-operation:** **Yes** — Yes, if resolved by registering the resource; set the segment to `updateProtectedItemRequests` (the default from the model name would be `dppBaseResources`).
  - [PORO-BF581B0B80566483](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/dataprotection/resource-manager/Microsoft.DataProtection/DataProtection/DppBaseResource.tsp#L221) `unregistered-resource` on GET `getUpdateProtectedItemRequestsObjects`
  - [PORO-E6F49A57BDB71BED](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/dataprotection/resource-manager/Microsoft.DataProtection/DataProtection/DppBaseResource.tsp#L212) `unregistered-resource` on GET `getDefaultUpdateProtectedItemRequestsObject`
- **TypeSpec operations on this type's paths:**
  - GET `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DataProtection/resourceGuards/{resourceGuardsName}/updateProtectedItemRequests/{requestName}` — `getDefaultUpdateProtectedItemRequestsObject` ([Microsoft.DataProtection/DataProtection/DppBaseResource.tsp:212](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/dataprotection/resource-manager/Microsoft.DataProtection/DataProtection/DppBaseResource.tsp#L212)), resolved as **not in resolver output**
  - GET `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DataProtection/resourceGuards/{resourceGuardsName}/updateProtectedItemRequests` — `getUpdateProtectedItemRequestsObjects` ([Microsoft.DataProtection/DataProtection/DppBaseResource.tsp:221](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/dataprotection/resource-manager/Microsoft.DataProtection/DataProtection/DppBaseResource.tsp#L221)), resolved as **not in resolver output**
- **Bicep:** [dataprotection/microsoft.dataprotection/2025-07-01](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/dataprotection/microsoft.dataprotection/2025-07-01/types.md) · [dataprotection/microsoft.dataprotection/2025-09-01](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/dataprotection/microsoft.dataprotection/2025-09-01/types.md) · [dataprotection/microsoft.dataprotection/2026-03-01](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/dataprotection/microsoft.dataprotection/2026-03-01/types.md) · [dataprotection/microsoft.dataprotection/2026-04-01-preview](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/dataprotection/microsoft.dataprotection/2026-04-01-preview/types.md) · [dataprotection/microsoft.dataprotection/2026-06-01](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/dataprotection/microsoft.dataprotection/2026-06-01/types.md) · [dataprotection/microsoft.dataprotection/2026-07-01](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/dataprotection/microsoft.dataprotection/2026-07-01/types.md) · [dataprotection/microsoft.dataprotection/2026-08-31-preview](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/dataprotection/microsoft.dataprotection/2026-08-31-preview/types.md)

<a id="register-resource-6"></a>
#### 6. `Microsoft.DataProtection/resourceGuards/updateProtectionPolicyRequests`

- **Fix type:** [Register an unregistered resource](../fix-guide.md#register-resource) · size 🟢 simple
- **Verdict:** TypeSpec encoding (API-neutral) — API-neutral resource registration / model association (see the fix). · cause: Resource registration (see the fix type) (PORO `unregistered-resource` (#5842))
- **PORO:** ✅ fixed by resolving a PORO violation
- **Bicep api-versions:** 2025-07-01, 2025-09-01, 2026-03-01, 2026-04-01-preview, 2026-06-01, 2026-07-01, 2026-08-31-preview
- **Problem:** TypeSpec declares GET `getDefaultUpdateProtectionPolicyRequestsObject` for `Microsoft.DataProtection/resourceGuards/updateProtectionPolicyRequests`, but as not attached to any resource; resolveArmResources returns no resource of this type.
- **Fix:** Register the response model as an ARM resource and declare these operations with ARM resource operation templates on its interface; set the segment to `updateProtectionPolicyRequests` (the default from the model name would be `dppBaseResources`) (see registration details).
- **Registration details:**
  - Resource model: `Microsoft.DataProtection.DppBaseResource` ([Microsoft.DataProtection/DataProtection/DppBaseResource.tsp:23](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/dataprotection/resource-manager/Microsoft.DataProtection/DataProtection/DppBaseResource.tsp#L23))
  - Base: ProxyResource; resource-group scoped
  - Type segment: Bicep needs `updateProtectionPolicyRequests`; the default from the model name is `dppBaseResources` → set `SegmentName = "updateProtectionPolicyRequests"`
  - Key: the model already declares `requestName`, matching the path parameter ✓
  - Parent: model already declares `@parentResource(ResourceGuardResource)` (`Microsoft.DataProtection/resourceGuards`) ✓
  - Bicep scopes: readable ResourceGroup; writable None
- **provider-or-resource-operation:** **Yes** — Yes, if resolved by registering the resource; set the segment to `updateProtectionPolicyRequests` (the default from the model name would be `dppBaseResources`).
  - [PORO-B79D79601D1E3DB3](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/dataprotection/resource-manager/Microsoft.DataProtection/DataProtection/DppBaseResource.tsp#L239) `unregistered-resource` on GET `getUpdateProtectionPolicyRequestsObjects`
  - [PORO-D58FF9D3A85D09FD](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/dataprotection/resource-manager/Microsoft.DataProtection/DataProtection/DppBaseResource.tsp#L230) `unregistered-resource` on GET `getDefaultUpdateProtectionPolicyRequestsObject`
- **TypeSpec operations on this type's paths:**
  - GET `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DataProtection/resourceGuards/{resourceGuardsName}/updateProtectionPolicyRequests/{requestName}` — `getDefaultUpdateProtectionPolicyRequestsObject` ([Microsoft.DataProtection/DataProtection/DppBaseResource.tsp:230](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/dataprotection/resource-manager/Microsoft.DataProtection/DataProtection/DppBaseResource.tsp#L230)), resolved as **not in resolver output**
  - GET `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DataProtection/resourceGuards/{resourceGuardsName}/updateProtectionPolicyRequests` — `getUpdateProtectionPolicyRequestsObjects` ([Microsoft.DataProtection/DataProtection/DppBaseResource.tsp:239](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/dataprotection/resource-manager/Microsoft.DataProtection/DataProtection/DppBaseResource.tsp#L239)), resolved as **not in resolver output**
- **Bicep:** [dataprotection/microsoft.dataprotection/2025-07-01](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/dataprotection/microsoft.dataprotection/2025-07-01/types.md) · [dataprotection/microsoft.dataprotection/2025-09-01](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/dataprotection/microsoft.dataprotection/2025-09-01/types.md) · [dataprotection/microsoft.dataprotection/2026-03-01](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/dataprotection/microsoft.dataprotection/2026-03-01/types.md) · [dataprotection/microsoft.dataprotection/2026-04-01-preview](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/dataprotection/microsoft.dataprotection/2026-04-01-preview/types.md) · [dataprotection/microsoft.dataprotection/2026-06-01](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/dataprotection/microsoft.dataprotection/2026-06-01/types.md) · [dataprotection/microsoft.dataprotection/2026-07-01](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/dataprotection/microsoft.dataprotection/2026-07-01/types.md) · [dataprotection/microsoft.dataprotection/2026-08-31-preview](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/dataprotection/microsoft.dataprotection/2026-08-31-preview/types.md)

<a id="list-function"></a>
## list* function not a resource action (3)

<a id="list-function-7"></a>
#### 7. `Microsoft.DataProtection/backupVaults/crossTenantVaultMappings/backupInstances`

- **Fix type:** [list* function not a resource action](../fix-guide.md#list-function) · size 🟢 simple
- **Verdict:** TypeSpec encoding (API-neutral) — Operation has no ARM operation decorator · cause: Operation has no ARM operation decorator (PORO `no-operation-decorator` (#5842))
  - POST `Microsoft.DataProtection/backupVaults/{vaultName}/crossTenantVaultMappings/{mappingName}/backupInstances/{backupInstanceName}/findRestorableTimeRanges` (`find`) has no ARM operation decorator (only `@armOperationRoute`) although its interface is `@armResourceOperations`.
- **PORO:** 🅱 Bicep-specific (outside PORO)
- **Bicep api-versions:** 2026-08-31-preview
- **Problem:** Bicep function `findRestorableTimeRanges` on `Microsoft.DataProtection/backupVaults/crossTenantVaultMappings/backupInstances`: the POST exists in TypeSpec but is dropped by resolveArmResources.
- **Fix:** Declare the POST on `Microsoft.DataProtection/backupVaults/crossTenantVaultMappings/backupInstances`'s `@armResourceOperations` interface with `ArmResourceActionSync<>` (or `@armResourceAction`) so it becomes a resource action.
- **TypeSpec operations on this type's paths:**
  - POST `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DataProtection/backupVaults/{vaultName}/crossTenantVaultMappings/{mappingName}/backupInstances/{backupInstanceName}/findRestorableTimeRanges` — `find` ([Microsoft.DataProtection/DataProtection/CrossTenantVaultMappingResource.tsp:410](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/dataprotection/resource-manager/Microsoft.DataProtection/DataProtection/CrossTenantVaultMappingResource.tsp#L410)), resolved as **not in resolver output**
- **Bicep:** [dataprotection/microsoft.dataprotection/2026-08-31-preview](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/dataprotection/microsoft.dataprotection/2026-08-31-preview/types.md)

<a id="list-function-8"></a>
#### 8. `Microsoft.DataProtection/backupVaults/crossTenantVaultMappings/backupInstances`

- **Fix type:** [list* function not a resource action](../fix-guide.md#list-function) · size 🟢 simple
- **Verdict:** TypeSpec encoding (API-neutral) — Operation has no ARM operation decorator · cause: Operation has no ARM operation decorator (PORO `no-operation-decorator` (#5842))
  - POST `Microsoft.DataProtection/backupVaults/{vaultName}/crossTenantVaultMappings/{mappingName}/backupInstances/{backupInstanceName}/restore` (`trigger`) has no ARM operation decorator (only `@armOperationRoute`) although its interface is `@armResourceOperations`.
- **PORO:** 🅱 Bicep-specific (outside PORO)
- **Bicep api-versions:** 2026-08-31-preview
- **Problem:** Bicep function `restore` on `Microsoft.DataProtection/backupVaults/crossTenantVaultMappings/backupInstances`: the POST exists in TypeSpec but is dropped by resolveArmResources.
- **Fix:** Declare the POST on `Microsoft.DataProtection/backupVaults/crossTenantVaultMappings/backupInstances`'s `@armResourceOperations` interface with `ArmResourceActionSync<>` (or `@armResourceAction`) so it becomes a resource action.
- **TypeSpec operations on this type's paths:**
  - POST `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DataProtection/backupVaults/{vaultName}/crossTenantVaultMappings/{mappingName}/backupInstances/{backupInstanceName}/restore` — `trigger` ([Microsoft.DataProtection/DataProtection/CrossTenantVaultMappingResource.tsp:376](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/dataprotection/resource-manager/Microsoft.DataProtection/DataProtection/CrossTenantVaultMappingResource.tsp#L376)), resolved as **not in resolver output**
- **Bicep:** [dataprotection/microsoft.dataprotection/2026-08-31-preview](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/dataprotection/microsoft.dataprotection/2026-08-31-preview/types.md)

<a id="list-function-9"></a>
#### 9. `Microsoft.DataProtection/backupVaults/crossTenantVaultMappings/backupInstances`

- **Fix type:** [list* function not a resource action](../fix-guide.md#list-function) · size 🟢 simple
- **Verdict:** TypeSpec encoding (API-neutral) — Operation has no ARM operation decorator · cause: Operation has no ARM operation decorator (PORO `no-operation-decorator` (#5842))
  - POST `Microsoft.DataProtection/backupVaults/{vaultName}/crossTenantVaultMappings/{mappingName}/backupInstances/{backupInstanceName}/validateRestore` (`trigger`) has no ARM operation decorator (only `@armOperationRoute`) although its interface is `@armResourceOperations`.
- **PORO:** 🅱 Bicep-specific (outside PORO)
- **Bicep api-versions:** 2026-08-31-preview
- **Problem:** Bicep function `validateRestore` on `Microsoft.DataProtection/backupVaults/crossTenantVaultMappings/backupInstances`: the POST exists in TypeSpec but is dropped by resolveArmResources.
- **Fix:** Declare the POST on `Microsoft.DataProtection/backupVaults/crossTenantVaultMappings/backupInstances`'s `@armResourceOperations` interface with `ArmResourceActionSync<>` (or `@armResourceAction`) so it becomes a resource action.
- **TypeSpec operations on this type's paths:**
  - POST `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DataProtection/backupVaults/{vaultName}/crossTenantVaultMappings/{mappingName}/backupInstances/{backupInstanceName}/validateRestore` — `trigger` ([Microsoft.DataProtection/DataProtection/CrossTenantVaultMappingResource.tsp:393](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/dataprotection/resource-manager/Microsoft.DataProtection/DataProtection/CrossTenantVaultMappingResource.tsp#L393)), resolved as **not in resolver output**
- **Bicep:** [dataprotection/microsoft.dataprotection/2026-08-31-preview](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/dataprotection/microsoft.dataprotection/2026-08-31-preview/types.md)
