# dnsresolver › Microsoft.Network/DnsResolver

[← summary](../README.md) · [fix guide](../fix-guide.md)

- **TypeSpec project:** [specification/dnsresolver/resource-manager/Microsoft.Network/DnsResolver](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/dnsresolver/resource-manager/Microsoft.Network/DnsResolver)
- **Bicep folders:** `dnsresolver`
- **TypeSpec issues:** 3 (3 needing work) · **complexity:** 🟢 simple · **via PORO:** 0 fixed, 0 related, 0 rule gap · **Bicep-specific:** 3

| Fix type | Issues | Complexity |
| --- | --- | --- |
| [list* function not a resource action](#list-function) | 3 | 🟢 simple |

<a id="list-function"></a>
## list* function not a resource action (3)

<a id="list-function-1"></a>
#### 1. `Microsoft.Network/virtualNetworks`

- **Fix type:** [list* function not a resource action](../fix-guide.md#list-function) · size 🟢 simple
- **Verdict:** TypeSpec encoding (API-neutral) — ARM operation in an interface without `@armResourceOperations` · cause: ARM operation in an interface without `@armResourceOperations` (`arm-resource-interface-requires-decorator` (exists; suppressed in these specs))
  - POST `Microsoft.Network/virtualNetworks/{virtualNetworkName}/listDnsForwardingRulesets` is decorated `@armResourceAction` on a registered resource, but interface `DnsForwardingRulesetsOperationGroup` has no `@armResourceOperations`, and resolveArmResources drops it.
- **PORO:** 🅱 Bicep-specific (outside PORO)
- **Bicep api-versions:** 2025-05-01, 2025-10-01-preview
- **Problem:** Bicep function `listDnsForwardingRulesets` on `Microsoft.Network/virtualNetworks`: the POST exists in TypeSpec but is dropped by resolveArmResources.
- **Fix:** Declare the POST on `Microsoft.Network/virtualNetworks`'s `@armResourceOperations` interface with `ArmResourceActionSync<>` (or `@armResourceAction`) so it becomes a resource action.
- **TypeSpec operations on this type's paths:**
  - POST `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/virtualNetworks/{virtualNetworkName}/listDnsForwardingRulesets` — `listByVirtualNetwork` ([Microsoft.Network/DnsResolver/routes.tsp:62](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/dnsresolver/resource-manager/Microsoft.Network/DnsResolver/routes.tsp#L62)), resolved as **not in resolver output**
- **Bicep:** [dnsresolver/microsoft.network/2025-05-01](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/dnsresolver/microsoft.network/2025-05-01/types.md) · [dnsresolver/microsoft.network/2025-10-01-preview](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/dnsresolver/microsoft.network/2025-10-01-preview/types.md)

<a id="list-function-2"></a>
#### 2. `Microsoft.Network/virtualNetworks`

- **Fix type:** [list* function not a resource action](../fix-guide.md#list-function) · size 🟢 simple
- **Verdict:** TypeSpec encoding (API-neutral) — ARM operation in an interface without `@armResourceOperations` · cause: ARM operation in an interface without `@armResourceOperations` (`arm-resource-interface-requires-decorator` (exists; suppressed in these specs))
  - POST `Microsoft.Network/virtualNetworks/{virtualNetworkName}/listDnsResolverPolicies` is decorated `@armResourceAction` on a registered resource, but interface `DnsResolverPoliciesOperationGroup` has no `@armResourceOperations`, and resolveArmResources drops it.
- **PORO:** 🅱 Bicep-specific (outside PORO)
- **Bicep api-versions:** 2025-05-01, 2025-10-01-preview
- **Problem:** Bicep function `listDnsResolverPolicies` on `Microsoft.Network/virtualNetworks`: the POST exists in TypeSpec but is dropped by resolveArmResources.
- **Fix:** Declare the POST on `Microsoft.Network/virtualNetworks`'s `@armResourceOperations` interface with `ArmResourceActionSync<>` (or `@armResourceAction`) so it becomes a resource action.
- **TypeSpec operations on this type's paths:**
  - POST `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/virtualNetworks/{virtualNetworkName}/listDnsResolverPolicies` — `listByVirtualNetwork` ([Microsoft.Network/DnsResolver/routes.tsp:86](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/dnsresolver/resource-manager/Microsoft.Network/DnsResolver/routes.tsp#L86)), resolved as **not in resolver output**
- **Bicep:** [dnsresolver/microsoft.network/2025-05-01](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/dnsresolver/microsoft.network/2025-05-01/types.md) · [dnsresolver/microsoft.network/2025-10-01-preview](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/dnsresolver/microsoft.network/2025-10-01-preview/types.md)

<a id="list-function-3"></a>
#### 3. `Microsoft.Network/virtualNetworks`

- **Fix type:** [list* function not a resource action](../fix-guide.md#list-function) · size 🟢 simple
- **Verdict:** TypeSpec encoding (API-neutral) — ARM operation in an interface without `@armResourceOperations` · cause: ARM operation in an interface without `@armResourceOperations` (`arm-resource-interface-requires-decorator` (exists; suppressed in these specs))
  - POST `Microsoft.Network/virtualNetworks/{virtualNetworkName}/listDnsResolvers` is decorated `@armResourceAction` on a registered resource, but interface `DnsResolversOperationGroup` has no `@armResourceOperations`, and resolveArmResources drops it.
- **PORO:** 🅱 Bicep-specific (outside PORO)
- **Bicep api-versions:** 2025-05-01, 2025-10-01-preview
- **Problem:** Bicep function `listDnsResolvers` on `Microsoft.Network/virtualNetworks`: the POST exists in TypeSpec but is dropped by resolveArmResources.
- **Fix:** Declare the POST on `Microsoft.Network/virtualNetworks`'s `@armResourceOperations` interface with `ArmResourceActionSync<>` (or `@armResourceAction`) so it becomes a resource action.
- **TypeSpec operations on this type's paths:**
  - POST `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/virtualNetworks/{virtualNetworkName}/listDnsResolvers` — `listByVirtualNetwork` ([Microsoft.Network/DnsResolver/routes.tsp:38](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/dnsresolver/resource-manager/Microsoft.Network/DnsResolver/routes.tsp#L38)), resolved as **not in resolver output**
- **Bicep:** [dnsresolver/microsoft.network/2025-05-01](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/dnsresolver/microsoft.network/2025-05-01/types.md) · [dnsresolver/microsoft.network/2025-10-01-preview](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/dnsresolver/microsoft.network/2025-10-01-preview/types.md)
