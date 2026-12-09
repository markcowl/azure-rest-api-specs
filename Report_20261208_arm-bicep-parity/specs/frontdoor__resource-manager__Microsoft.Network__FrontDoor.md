# frontdoor › Microsoft.Network/FrontDoor

[← summary](../README.md) · [fix guide](../fix-guide.md)

- **TypeSpec project:** [specification/frontdoor/resource-manager/Microsoft.Network/FrontDoor](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/frontdoor/resource-manager/Microsoft.Network/FrontDoor)
- **Bicep folders:** `frontdoor`
- **Issues:** 10 · **estimated effort:** 2.3 d

| Fix type | Issues | Effort |
| --- | --- | --- |
| [Register an unregistered resource](#register-resource) | 6 | 2.3 d |
| [Resource action fixed by registering its resource (no extra work)](#fixed-by-registration) | 4 | 0 h |

<a id="register-resource"></a>
## Register an unregistered resource (6)

<a id="register-resource-1"></a>
#### 1. `Microsoft.Network/frontDoors`

- **Fix type:** [Register an unregistered resource](../fix-guide.md#register-resource) · effort ≈ 3 h
- **Bicep api-versions:** 2025-10-01, 2025-11-01, 2026-04-01
- **Problem:** TypeSpec declares GET `get`, PUT `createOrUpdate` for `Microsoft.Network/frontDoors`, but as not attached to any resource; resolveArmResources returns no resource of this type.
- **Fix:** Register the response model as an ARM resource and declare these operations with ARM resource operation templates on its interface; the model already declares `@segment("frontDoors")` ✓ (see registration details).
- **Registration details:**
  - Resource model: `Microsoft.Network.FrontDoor` ([Microsoft.Network/FrontDoor/FrontDoor.tsp:20](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/frontdoor/resource-manager/Microsoft.Network/FrontDoor/FrontDoor.tsp#L20))
  - Base: TrackedResource; resource-group scoped
  - Type segment: the model already declares `frontDoors`, which matches Bicep ✓
  - Key: the model already declares `frontDoorName`, matching the path parameter ✓
  - Bicep scopes: readable ResourceGroup; writable ResourceGroup
- **provider-or-resource-operation:** **Yes** — Yes, if resolved by registering the resource; the model already declares `@segment("frontDoors")` ✓.
  - [PORO-2508F1A09F7D378A](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/frontdoor/resource-manager/Microsoft.Network/FrontDoor/FrontDoor.tsp#L75) `unregistered-resource` on GET `listByResourceGroup`
  - [PORO-508A1D6D1D232A31](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/frontdoor/resource-manager/Microsoft.Network/FrontDoor/FrontDoor.tsp#L84) `unregistered-resource` on GET `list`
  - [PORO-56C10471A9A846CC](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/frontdoor/resource-manager/Microsoft.Network/FrontDoor/FrontDoor.tsp#L44) `unregistered-resource` on PUT `createOrUpdate`
  - [PORO-B6A0166FDC3E7424](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/frontdoor/resource-manager/Microsoft.Network/FrontDoor/FrontDoor.tsp#L36) `unregistered-resource` on GET `get`
  - [PORO-B854BBD4CD4D6B9A](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/frontdoor/resource-manager/Microsoft.Network/FrontDoor/FrontDoor.tsp#L65) `unregistered-resource` on DELETE `delete`
- **TypeSpec operations on this type's paths:**
  - GET `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/frontDoors/{frontDoorName}` — `get` ([Microsoft.Network/FrontDoor/FrontDoor.tsp:36](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/frontdoor/resource-manager/Microsoft.Network/FrontDoor/FrontDoor.tsp#L36)), resolved as **not in resolver output**
  - PUT `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/frontDoors/{frontDoorName}` — `createOrUpdate` ([Microsoft.Network/FrontDoor/FrontDoor.tsp:44](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/frontdoor/resource-manager/Microsoft.Network/FrontDoor/FrontDoor.tsp#L44)), resolved as **not in resolver output**
  - DELETE `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/frontDoors/{frontDoorName}` — `delete` ([Microsoft.Network/FrontDoor/FrontDoor.tsp:65](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/frontdoor/resource-manager/Microsoft.Network/FrontDoor/FrontDoor.tsp#L65)), resolved as **not in resolver output**
  - GET `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/frontDoors` — `listByResourceGroup` ([Microsoft.Network/FrontDoor/FrontDoor.tsp:75](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/frontdoor/resource-manager/Microsoft.Network/FrontDoor/FrontDoor.tsp#L75)), resolved as **not in resolver output**
  - GET `/subscriptions/{subscriptionId}/providers/Microsoft.Network/frontDoors` — `list` ([Microsoft.Network/FrontDoor/FrontDoor.tsp:84](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/frontdoor/resource-manager/Microsoft.Network/FrontDoor/FrontDoor.tsp#L84)), resolved as **not in resolver output**
- **Bicep:** [frontdoor/microsoft.network/2025-10-01](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/frontdoor/microsoft.network/2025-10-01/types.md) · [frontdoor/microsoft.network/2025-11-01](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/frontdoor/microsoft.network/2025-11-01/types.md) · [frontdoor/microsoft.network/2026-04-01](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/frontdoor/microsoft.network/2026-04-01/types.md)

<a id="register-resource-2"></a>
#### 2. `Microsoft.Network/frontDoors/frontendEndpoints`

- **Fix type:** [Register an unregistered resource](../fix-guide.md#register-resource) · effort ≈ 3 h
- **Bicep api-versions:** 2025-10-01, 2025-11-01, 2026-04-01
- **Problem:** TypeSpec declares GET `get` for `Microsoft.Network/frontDoors/frontendEndpoints`, but as not attached to any resource; resolveArmResources returns no resource of this type.
- **Fix:** Register the response model as an ARM resource and declare these operations with ARM resource operation templates on its interface; the model already declares `@segment("frontendEndpoints")` ✓; also register the parent `Microsoft.Network/frontDoors` (see registration details).
- **Registration details:**
  - Resource model: `Microsoft.Network.FrontendEndpoint` ([Microsoft.Network/FrontDoor/FrontendEndpoint.tsp:22](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/frontdoor/resource-manager/Microsoft.Network/FrontDoor/FrontendEndpoint.tsp#L22))
  - Base: ProxyResource; resource-group scoped
  - Type segment: the model already declares `frontendEndpoints`, which matches Bicep ✓
  - Key: the model already declares `frontendEndpointName`, matching the path parameter ✓
  - Parent: `Microsoft.Network/frontDoors` is **not registered** — register it too, then `@parentResource(...)`
  - Bicep scopes: readable ResourceGroup; writable None
- **provider-or-resource-operation:** **Yes** — Yes, if resolved by registering the resource; the model already declares `@segment("frontendEndpoints")` ✓; also register the parent `Microsoft.Network/frontDoors`.
  - [PORO-1314D4D729174D0E](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/frontdoor/resource-manager/Microsoft.Network/FrontDoor/FrontendEndpoint.tsp#L39) `unregistered-resource` on GET `get`
  - [PORO-A378929AE28E2107](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/frontdoor/resource-manager/Microsoft.Network/FrontDoor/FrontendEndpoint.tsp#L45) `unregistered-resource` on GET `listByFrontDoor`
- **TypeSpec operations on this type's paths:**
  - GET `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/frontDoors/{frontDoorName}/frontendEndpoints/{frontendEndpointName}` — `get` ([Microsoft.Network/FrontDoor/FrontendEndpoint.tsp:39](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/frontdoor/resource-manager/Microsoft.Network/FrontDoor/FrontendEndpoint.tsp#L39)), resolved as **not in resolver output**
  - GET `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/frontDoors/{frontDoorName}/frontendEndpoints` — `listByFrontDoor` ([Microsoft.Network/FrontDoor/FrontendEndpoint.tsp:45](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/frontdoor/resource-manager/Microsoft.Network/FrontDoor/FrontendEndpoint.tsp#L45)), resolved as **not in resolver output**
- **Bicep:** [frontdoor/microsoft.network/2025-10-01](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/frontdoor/microsoft.network/2025-10-01/types.md) · [frontdoor/microsoft.network/2025-11-01](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/frontdoor/microsoft.network/2025-11-01/types.md) · [frontdoor/microsoft.network/2026-04-01](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/frontdoor/microsoft.network/2026-04-01/types.md)

<a id="register-resource-3"></a>
#### 3. `Microsoft.Network/frontDoors/rulesEngines`

- **Fix type:** [Register an unregistered resource](../fix-guide.md#register-resource) · effort ≈ 3 h
- **Bicep api-versions:** 2025-10-01, 2025-11-01, 2026-04-01
- **Problem:** TypeSpec declares GET `get`, PUT `createOrUpdate` for `Microsoft.Network/frontDoors/rulesEngines`, but as not attached to any resource; resolveArmResources returns no resource of this type.
- **Fix:** Register the response model as an ARM resource and declare these operations with ARM resource operation templates on its interface; the model already declares `@segment("rulesEngines")` ✓; also register the parent `Microsoft.Network/frontDoors` (see registration details).
- **Registration details:**
  - Resource model: `Microsoft.Network.RulesEngine` ([Microsoft.Network/FrontDoor/RulesEngine.tsp:22](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/frontdoor/resource-manager/Microsoft.Network/FrontDoor/RulesEngine.tsp#L22))
  - Base: ProxyResource; resource-group scoped
  - Type segment: the model already declares `rulesEngines`, which matches Bicep ✓
  - Key: the model already declares `rulesEngineName`, matching the path parameter ✓
  - Parent: `Microsoft.Network/frontDoors` is **not registered** — register it too, then `@parentResource(...)`
  - Bicep scopes: readable ResourceGroup; writable ResourceGroup
- **provider-or-resource-operation:** **Yes** — Yes, if resolved by registering the resource; the model already declares `@segment("rulesEngines")` ✓; also register the parent `Microsoft.Network/frontDoors`.
  - [PORO-10ECAB7997E54D94](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/frontdoor/resource-manager/Microsoft.Network/FrontDoor/RulesEngine.tsp#L70) `unregistered-resource` on DELETE `delete`
  - [PORO-48C7F0E87B2784F8](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/frontdoor/resource-manager/Microsoft.Network/FrontDoor/RulesEngine.tsp#L48) `unregistered-resource` on PUT `createOrUpdate`
  - [PORO-D13A17B83CEF5A5D](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/frontdoor/resource-manager/Microsoft.Network/FrontDoor/RulesEngine.tsp#L39) `unregistered-resource` on GET `get`
  - [PORO-F5ADAB11258F6693](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/frontdoor/resource-manager/Microsoft.Network/FrontDoor/RulesEngine.tsp#L81) `unregistered-resource` on GET `listByFrontDoor`
- **TypeSpec operations on this type's paths:**
  - GET `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/frontDoors/{frontDoorName}/rulesEngines/{rulesEngineName}` — `get` ([Microsoft.Network/FrontDoor/RulesEngine.tsp:39](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/frontdoor/resource-manager/Microsoft.Network/FrontDoor/RulesEngine.tsp#L39)), resolved as **not in resolver output**
  - PUT `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/frontDoors/{frontDoorName}/rulesEngines/{rulesEngineName}` — `createOrUpdate` ([Microsoft.Network/FrontDoor/RulesEngine.tsp:48](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/frontdoor/resource-manager/Microsoft.Network/FrontDoor/RulesEngine.tsp#L48)), resolved as **not in resolver output**
  - DELETE `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/frontDoors/{frontDoorName}/rulesEngines/{rulesEngineName}` — `delete` ([Microsoft.Network/FrontDoor/RulesEngine.tsp:70](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/frontdoor/resource-manager/Microsoft.Network/FrontDoor/RulesEngine.tsp#L70)), resolved as **not in resolver output**
  - GET `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/frontDoors/{frontDoorName}/rulesEngines` — `listByFrontDoor` ([Microsoft.Network/FrontDoor/RulesEngine.tsp:81](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/frontdoor/resource-manager/Microsoft.Network/FrontDoor/RulesEngine.tsp#L81)), resolved as **not in resolver output**
- **Bicep:** [frontdoor/microsoft.network/2025-10-01](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/frontdoor/microsoft.network/2025-10-01/types.md) · [frontdoor/microsoft.network/2025-11-01](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/frontdoor/microsoft.network/2025-11-01/types.md) · [frontdoor/microsoft.network/2026-04-01](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/frontdoor/microsoft.network/2026-04-01/types.md)

<a id="register-resource-4"></a>
#### 4. `Microsoft.Network/FrontDoorWebApplicationFirewallPolicies`

- **Fix type:** [Register an unregistered resource](../fix-guide.md#register-resource) · effort ≈ 3 h
- **Bicep api-versions:** 2025-10-01, 2025-11-01, 2026-04-01
- **Problem:** TypeSpec declares GET `get`, PUT `createOrUpdate` for `Microsoft.Network/FrontDoorWebApplicationFirewallPolicies`, but as not attached to any resource; resolveArmResources returns no resource of this type.
- **Fix:** Register the response model as an ARM resource and declare these operations with ARM resource operation templates on its interface; the model already declares `@segment("FrontDoorWebApplicationFirewallPolicies")` ✓ (see registration details).
- **Registration details:**
  - Resource model: `Microsoft.Network.WebApplicationFirewallPolicy` ([Microsoft.Network/FrontDoor/WebApplicationFirewallPolicy.tsp:20](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/frontdoor/resource-manager/Microsoft.Network/FrontDoor/WebApplicationFirewallPolicy.tsp#L20))
  - Base: TrackedResource; resource-group scoped
  - Type segment: the model already declares `FrontDoorWebApplicationFirewallPolicies`, which matches Bicep ✓
  - Key: the model already declares `policyName`, matching the path parameter ✓
  - Bicep scopes: readable ResourceGroup; writable ResourceGroup
- **provider-or-resource-operation:** **Yes** — Yes, if resolved by registering the resource; the model already declares `@segment("FrontDoorWebApplicationFirewallPolicies")` ✓.
  - [PORO-45E634D7C3C9E366](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/frontdoor/resource-manager/Microsoft.Network/FrontDoor/WebApplicationFirewallPolicy.tsp#L108) `unregistered-resource` on GET `listBySubscription`
  - [PORO-77F2DFDDFF709D79](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/frontdoor/resource-manager/Microsoft.Network/FrontDoor/WebApplicationFirewallPolicy.tsp#L99) `unregistered-resource` on GET `list`
  - [PORO-B74AA7669AAED383](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/frontdoor/resource-manager/Microsoft.Network/FrontDoor/WebApplicationFirewallPolicy.tsp#L74) `unregistered-resource` on PATCH `update`
  - [PORO-BD298AECADF488A8](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/frontdoor/resource-manager/Microsoft.Network/FrontDoor/WebApplicationFirewallPolicy.tsp#L87) `unregistered-resource` on DELETE `delete`
  - [PORO-E3839A9BC262D5A1](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/frontdoor/resource-manager/Microsoft.Network/FrontDoor/WebApplicationFirewallPolicy.tsp#L47) `unregistered-resource` on GET `get`
  - [PORO-F84DCC9995BBA150](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/frontdoor/resource-manager/Microsoft.Network/FrontDoor/WebApplicationFirewallPolicy.tsp#L54) `unregistered-resource` on PUT `createOrUpdate`
- **TypeSpec operations on this type's paths:**
  - GET `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/FrontDoorWebApplicationFirewallPolicies/{policyName}` — `get` ([Microsoft.Network/FrontDoor/WebApplicationFirewallPolicy.tsp:47](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/frontdoor/resource-manager/Microsoft.Network/FrontDoor/WebApplicationFirewallPolicy.tsp#L47)), resolved as **not in resolver output**
  - PUT `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/FrontDoorWebApplicationFirewallPolicies/{policyName}` — `createOrUpdate` ([Microsoft.Network/FrontDoor/WebApplicationFirewallPolicy.tsp:54](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/frontdoor/resource-manager/Microsoft.Network/FrontDoor/WebApplicationFirewallPolicy.tsp#L54)), resolved as **not in resolver output**
  - PATCH `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/FrontDoorWebApplicationFirewallPolicies/{policyName}` — `update` ([Microsoft.Network/FrontDoor/WebApplicationFirewallPolicy.tsp:74](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/frontdoor/resource-manager/Microsoft.Network/FrontDoor/WebApplicationFirewallPolicy.tsp#L74)), resolved as **not in resolver output**
  - DELETE `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/FrontDoorWebApplicationFirewallPolicies/{policyName}` — `delete` ([Microsoft.Network/FrontDoor/WebApplicationFirewallPolicy.tsp:86](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/frontdoor/resource-manager/Microsoft.Network/FrontDoor/WebApplicationFirewallPolicy.tsp#L86)), resolved as **not in resolver output**
  - GET `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/FrontDoorWebApplicationFirewallPolicies` — `list` ([Microsoft.Network/FrontDoor/WebApplicationFirewallPolicy.tsp:99](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/frontdoor/resource-manager/Microsoft.Network/FrontDoor/WebApplicationFirewallPolicy.tsp#L99)), resolved as **not in resolver output**
  - GET `/subscriptions/{subscriptionId}/providers/Microsoft.Network/FrontDoorWebApplicationFirewallPolicies` — `listBySubscription` ([Microsoft.Network/FrontDoor/WebApplicationFirewallPolicy.tsp:108](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/frontdoor/resource-manager/Microsoft.Network/FrontDoor/WebApplicationFirewallPolicy.tsp#L108)), resolved as **not in resolver output**
- **Bicep:** [frontdoor/microsoft.network/2025-10-01](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/frontdoor/microsoft.network/2025-10-01/types.md) · [frontdoor/microsoft.network/2025-11-01](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/frontdoor/microsoft.network/2025-11-01/types.md) · [frontdoor/microsoft.network/2026-04-01](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/frontdoor/microsoft.network/2026-04-01/types.md)

<a id="register-resource-5"></a>
#### 5. `Microsoft.Network/NetworkExperimentProfiles`

- **Fix type:** [Register an unregistered resource](../fix-guide.md#register-resource) · effort ≈ 3 h
- **Bicep api-versions:** 2025-10-01, 2025-11-01, 2026-04-01
- **Problem:** TypeSpec declares GET `get`, PUT `createOrUpdate` for `Microsoft.Network/NetworkExperimentProfiles`, but as not attached to any resource; resolveArmResources returns no resource of this type.
- **Fix:** Register the response model as an ARM resource and declare these operations with ARM resource operation templates on its interface; the model already declares `@segment("NetworkExperimentProfiles")` ✓ (see registration details).
- **Registration details:**
  - Resource model: `Microsoft.Network.Profile` ([Microsoft.Network/FrontDoor/Profile.tsp:20](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/frontdoor/resource-manager/Microsoft.Network/FrontDoor/Profile.tsp#L20))
  - Base: TrackedResource; resource-group scoped
  - Type segment: the model already declares `NetworkExperimentProfiles`, which matches Bicep ✓
  - Key: the model already declares `profileName`, matching the path parameter ✓
  - Bicep scopes: readable ResourceGroup; writable ResourceGroup
- **provider-or-resource-operation:** **Yes** — Yes, if resolved by registering the resource; the model already declares `@segment("NetworkExperimentProfiles")` ✓.
  - [PORO-22C77BD30AC0E6F2](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/frontdoor/resource-manager/Microsoft.Network/FrontDoor/Profile.tsp#L95) `unregistered-resource` on DELETE `delete`
  - [PORO-27FBFA75F669271A](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/frontdoor/resource-manager/Microsoft.Network/FrontDoor/Profile.tsp#L120) `unregistered-resource` on GET `list`
  - [PORO-5BF8F2907E649548](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/frontdoor/resource-manager/Microsoft.Network/FrontDoor/Profile.tsp#L44) `unregistered-resource` on GET `get`
  - [PORO-C2D6EBCAF0089CDC](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/frontdoor/resource-manager/Microsoft.Network/FrontDoor/Profile.tsp#L53) `unregistered-resource` on PUT `createOrUpdate`
  - [PORO-CD4AC87870F5F43F](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/frontdoor/resource-manager/Microsoft.Network/FrontDoor/Profile.tsp#L109) `unregistered-resource` on GET `listByResourceGroup`
  - [PORO-CFE65593EFDD15AC](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/frontdoor/resource-manager/Microsoft.Network/FrontDoor/Profile.tsp#L76) `unregistered-resource` on PATCH `update`
- **TypeSpec operations on this type's paths:**
  - GET `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/NetworkExperimentProfiles/{profileName}` — `get` ([Microsoft.Network/FrontDoor/Profile.tsp:44](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/frontdoor/resource-manager/Microsoft.Network/FrontDoor/Profile.tsp#L44)), resolved as **not in resolver output**
  - PUT `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/NetworkExperimentProfiles/{profileName}` — `createOrUpdate` ([Microsoft.Network/FrontDoor/Profile.tsp:53](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/frontdoor/resource-manager/Microsoft.Network/FrontDoor/Profile.tsp#L53)), resolved as **not in resolver output**
  - PATCH `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/NetworkExperimentProfiles/{profileName}` — `update` ([Microsoft.Network/FrontDoor/Profile.tsp:76](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/frontdoor/resource-manager/Microsoft.Network/FrontDoor/Profile.tsp#L76)), resolved as **not in resolver output**
  - DELETE `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/NetworkExperimentProfiles/{profileName}` — `delete` ([Microsoft.Network/FrontDoor/Profile.tsp:92](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/frontdoor/resource-manager/Microsoft.Network/FrontDoor/Profile.tsp#L92)), resolved as **not in resolver output**
  - GET `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/NetworkExperimentProfiles` — `listByResourceGroup` ([Microsoft.Network/FrontDoor/Profile.tsp:109](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/frontdoor/resource-manager/Microsoft.Network/FrontDoor/Profile.tsp#L109)), resolved as **not in resolver output**
  - GET `/subscriptions/{subscriptionId}/providers/Microsoft.Network/NetworkExperimentProfiles` — `list` ([Microsoft.Network/FrontDoor/Profile.tsp:120](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/frontdoor/resource-manager/Microsoft.Network/FrontDoor/Profile.tsp#L120)), resolved as **not in resolver output**
- **Bicep:** [frontdoor/microsoft.network/2025-10-01](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/frontdoor/microsoft.network/2025-10-01/types.md) · [frontdoor/microsoft.network/2025-11-01](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/frontdoor/microsoft.network/2025-11-01/types.md) · [frontdoor/microsoft.network/2026-04-01](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/frontdoor/microsoft.network/2026-04-01/types.md)

<a id="register-resource-6"></a>
#### 6. `Microsoft.Network/NetworkExperimentProfiles/Experiments`

- **Fix type:** [Register an unregistered resource](../fix-guide.md#register-resource) · effort ≈ 3 h
- **Bicep api-versions:** 2025-10-01, 2025-11-01, 2026-04-01
- **Problem:** TypeSpec declares GET `get`, PUT `createOrUpdate` for `Microsoft.Network/NetworkExperimentProfiles/Experiments`, but as not attached to any resource; resolveArmResources returns no resource of this type.
- **Fix:** Register the response model as an ARM resource and declare these operations with ARM resource operation templates on its interface; the model already declares `@segment("Experiments")` ✓; also register the parent `Microsoft.Network/NetworkExperimentProfiles` (see registration details).
- **Registration details:**
  - Resource model: `Microsoft.Network.Experiment` ([Microsoft.Network/FrontDoor/Experiment.tsp:22](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/frontdoor/resource-manager/Microsoft.Network/FrontDoor/Experiment.tsp#L22))
  - Base: TrackedResource; resource-group scoped
  - Type segment: the model already declares `Experiments`, which matches Bicep ✓
  - Key: the model already declares `experimentName`, matching the path parameter ✓
  - Parent: `Microsoft.Network/NetworkExperimentProfiles` is **not registered** — register it too, then `@parentResource(...)`
  - Bicep scopes: readable ResourceGroup; writable ResourceGroup
- **provider-or-resource-operation:** **Yes** — Yes, if resolved by registering the resource; the model already declares `@segment("Experiments")` ✓; also register the parent `Microsoft.Network/NetworkExperimentProfiles`.
  - [PORO-19DACB4FB2B73AA9](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/frontdoor/resource-manager/Microsoft.Network/FrontDoor/Experiment.tsp#L72) `unregistered-resource` on PATCH `update`
  - [PORO-75DF6A14DD9120F6](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/frontdoor/resource-manager/Microsoft.Network/FrontDoor/Experiment.tsp#L91) `unregistered-resource` on DELETE `delete`
  - [PORO-7B2C5739E61ABCBE](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/frontdoor/resource-manager/Microsoft.Network/FrontDoor/Experiment.tsp#L49) `unregistered-resource` on PUT `createOrUpdate`
  - [PORO-C509A2AFCA14B664](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/frontdoor/resource-manager/Microsoft.Network/FrontDoor/Experiment.tsp#L105) `unregistered-resource` on GET `listByProfile`
  - [PORO-E83D9DC94824CF57](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/frontdoor/resource-manager/Microsoft.Network/FrontDoor/Experiment.tsp#L40) `unregistered-resource` on GET `get`
- **TypeSpec operations on this type's paths:**
  - GET `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/NetworkExperimentProfiles/{profileName}/Experiments/{experimentName}` — `get` ([Microsoft.Network/FrontDoor/Experiment.tsp:40](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/frontdoor/resource-manager/Microsoft.Network/FrontDoor/Experiment.tsp#L40)), resolved as **not in resolver output**
  - PUT `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/NetworkExperimentProfiles/{profileName}/Experiments/{experimentName}` — `createOrUpdate` ([Microsoft.Network/FrontDoor/Experiment.tsp:49](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/frontdoor/resource-manager/Microsoft.Network/FrontDoor/Experiment.tsp#L49)), resolved as **not in resolver output**
  - PATCH `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/NetworkExperimentProfiles/{profileName}/Experiments/{experimentName}` — `update` ([Microsoft.Network/FrontDoor/Experiment.tsp:72](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/frontdoor/resource-manager/Microsoft.Network/FrontDoor/Experiment.tsp#L72)), resolved as **not in resolver output**
  - DELETE `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/NetworkExperimentProfiles/{profileName}/Experiments/{experimentName}` — `delete` ([Microsoft.Network/FrontDoor/Experiment.tsp:88](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/frontdoor/resource-manager/Microsoft.Network/FrontDoor/Experiment.tsp#L88)), resolved as **not in resolver output**
  - GET `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/NetworkExperimentProfiles/{profileName}/Experiments` — `listByProfile` ([Microsoft.Network/FrontDoor/Experiment.tsp:105](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/frontdoor/resource-manager/Microsoft.Network/FrontDoor/Experiment.tsp#L105)), resolved as **not in resolver output**
- **Bicep:** [frontdoor/microsoft.network/2025-10-01](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/frontdoor/microsoft.network/2025-10-01/types.md) · [frontdoor/microsoft.network/2025-11-01](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/frontdoor/microsoft.network/2025-11-01/types.md) · [frontdoor/microsoft.network/2026-04-01](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/frontdoor/microsoft.network/2026-04-01/types.md)

<a id="fixed-by-registration"></a>
## Resource action fixed by registering its resource (no extra work) (4)

<a id="fixed-by-registration-7"></a>
#### 7. `Microsoft.Network/frontDoors`

- **Fix type:** [Resource action fixed by registering its resource (no extra work)](../fix-guide.md#fixed-by-registration) · effort ≈ 0 h
- **Bicep api-versions:** 2025-10-01, 2025-11-01, 2026-04-01
- **Problem:** Bicep function `validateCustomDomain` on `Microsoft.Network/frontDoors`: the POST exists in TypeSpec but is dropped by resolveArmResources.
- **Fix:** Fixed by the register-resource issue for `Microsoft.Network/frontDoors`: the POST(s) already sit on the same interface as its GET/PUT, so once that interface is the `@armResourceOperations` interface of the registered model they become resource actions (use `ArmResourceActionSync<>` if they are plain operations).
- **provider-or-resource-operation:** **Yes** — Yes: resolving it by declaring `validateCustomDomain` as a resource action on `Microsoft.Network/frontDoors` (`ArmResourceActionSync<>`; the action name defaults to the operation name, so keep `@action("validateCustomDomain")` if they differ) - this also requires registering `Microsoft.Network/frontDoors` (see the register-resource issue) yields function `validateCustomDomain`.
  - [PORO-1B4EAD80A9829D41](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/frontdoor/resource-manager/Microsoft.Network/FrontDoor/FrontDoor.tsp#L93) `unregistered-resource` on POST `validateCustomDomain`
- **TypeSpec operations on this type's paths:**
  - POST `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/frontDoors/{frontDoorName}/validateCustomDomain` — `validateCustomDomain` ([Microsoft.Network/FrontDoor/FrontDoor.tsp:93](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/frontdoor/resource-manager/Microsoft.Network/FrontDoor/FrontDoor.tsp#L93)), resolved as **not in resolver output**
- **Bicep:** [frontdoor/microsoft.network/2025-10-01](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/frontdoor/microsoft.network/2025-10-01/types.md) · [frontdoor/microsoft.network/2025-11-01](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/frontdoor/microsoft.network/2025-11-01/types.md) · [frontdoor/microsoft.network/2026-04-01](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/frontdoor/microsoft.network/2026-04-01/types.md)

<a id="fixed-by-registration-8"></a>
#### 8. `Microsoft.Network/frontDoors`

- **Fix type:** [Resource action fixed by registering its resource (no extra work)](../fix-guide.md#fixed-by-registration) · effort ≈ 0 h
- **Bicep api-versions:** 2025-10-01, 2025-11-01, 2026-04-01
- **Problem:** Bicep function `purge` on `Microsoft.Network/frontDoors`: the POST exists in TypeSpec but is dropped by resolveArmResources.
- **Fix:** Fixed by the register-resource issue for `Microsoft.Network/frontDoors`: the POST(s) already sit on the same interface as its GET/PUT, so once that interface is the `@armResourceOperations` interface of the registered model they become resource actions (use `ArmResourceActionSync<>` if they are plain operations).
- **provider-or-resource-operation:** **Yes** — Yes: resolving it by declaring `purge` as a resource action on `Microsoft.Network/frontDoors` (`ArmResourceActionSync<>`; the action name defaults to the operation name, so keep `@action("purge")` if they differ) - this also requires registering `Microsoft.Network/frontDoors` (see the register-resource issue) yields function `purge`.
  - [PORO-6A5964D81426C8B7](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/frontdoor/resource-manager/Microsoft.Network/FrontDoor/FrontDoor.tsp#L105) `unregistered-resource` on POST `purgeContent`
- **TypeSpec operations on this type's paths:**
  - POST `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/frontDoors/{frontDoorName}/purge` — `purgeContent` ([Microsoft.Network/FrontDoor/FrontDoor.tsp:105](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/frontdoor/resource-manager/Microsoft.Network/FrontDoor/FrontDoor.tsp#L105)), resolved as **not in resolver output**
- **Bicep:** [frontdoor/microsoft.network/2025-10-01](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/frontdoor/microsoft.network/2025-10-01/types.md) · [frontdoor/microsoft.network/2025-11-01](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/frontdoor/microsoft.network/2025-11-01/types.md) · [frontdoor/microsoft.network/2026-04-01](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/frontdoor/microsoft.network/2026-04-01/types.md)

<a id="fixed-by-registration-9"></a>
#### 9. `Microsoft.Network/frontDoors/frontendEndpoints`

- **Fix type:** [Resource action fixed by registering its resource (no extra work)](../fix-guide.md#fixed-by-registration) · effort ≈ 0 h
- **Bicep api-versions:** 2025-10-01, 2025-11-01, 2026-04-01
- **Problem:** Bicep function `disableHttps` on `Microsoft.Network/frontDoors/frontendEndpoints`: the POST exists in TypeSpec but is dropped by resolveArmResources.
- **Fix:** Fixed by the register-resource issue for `Microsoft.Network/frontDoors/frontendEndpoints`: the POST(s) already sit on the same interface as its GET/PUT, so once that interface is the `@armResourceOperations` interface of the registered model they become resource actions (use `ArmResourceActionSync<>` if they are plain operations).
- **provider-or-resource-operation:** **Yes** — Yes: resolving it by declaring `disableHttps` as a resource action on `Microsoft.Network/frontDoors/frontendEndpoints` (`ArmResourceActionSync<>`; the action name defaults to the operation name, so keep `@action("disableHttps")` if they differ) - this also requires registering `Microsoft.Network/frontDoors/frontendEndpoints` (see the register-resource issue) yields function `disableHttps`.
  - [PORO-EB8CDBA3D0EFD933](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/frontdoor/resource-manager/Microsoft.Network/FrontDoor/FrontendEndpoint.tsp#L70) `unregistered-resource` on POST `disableHttps`
- **TypeSpec operations on this type's paths:**
  - POST `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/frontDoors/{frontDoorName}/frontendEndpoints/{frontendEndpointName}/disableHttps` — `disableHttps` ([Microsoft.Network/FrontDoor/FrontendEndpoint.tsp:70](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/frontdoor/resource-manager/Microsoft.Network/FrontDoor/FrontendEndpoint.tsp#L70)), resolved as **not in resolver output**
- **Bicep:** [frontdoor/microsoft.network/2025-10-01](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/frontdoor/microsoft.network/2025-10-01/types.md) · [frontdoor/microsoft.network/2025-11-01](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/frontdoor/microsoft.network/2025-11-01/types.md) · [frontdoor/microsoft.network/2026-04-01](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/frontdoor/microsoft.network/2026-04-01/types.md)

<a id="fixed-by-registration-10"></a>
#### 10. `Microsoft.Network/frontDoors/frontendEndpoints`

- **Fix type:** [Resource action fixed by registering its resource (no extra work)](../fix-guide.md#fixed-by-registration) · effort ≈ 0 h
- **Bicep api-versions:** 2025-10-01, 2025-11-01, 2026-04-01
- **Problem:** Bicep function `enableHttps` on `Microsoft.Network/frontDoors/frontendEndpoints`: the POST exists in TypeSpec but is dropped by resolveArmResources.
- **Fix:** Fixed by the register-resource issue for `Microsoft.Network/frontDoors/frontendEndpoints`: the POST(s) already sit on the same interface as its GET/PUT, so once that interface is the `@armResourceOperations` interface of the registered model they become resource actions (use `ArmResourceActionSync<>` if they are plain operations).
- **provider-or-resource-operation:** **Yes** — Yes: resolving it by declaring `enableHttps` as a resource action on `Microsoft.Network/frontDoors/frontendEndpoints` (`ArmResourceActionSync<>`; the action name defaults to the operation name, so keep `@action("enableHttps")` if they differ) - this also requires registering `Microsoft.Network/frontDoors/frontendEndpoints` (see the register-resource issue) yields function `enableHttps`.
  - [PORO-31A4A2A313D426CF](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/frontdoor/resource-manager/Microsoft.Network/FrontDoor/FrontendEndpoint.tsp#L56) `unregistered-resource` on POST `enableHttps`
- **TypeSpec operations on this type's paths:**
  - POST `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/frontDoors/{frontDoorName}/frontendEndpoints/{frontendEndpointName}/enableHttps` — `enableHttps` ([Microsoft.Network/FrontDoor/FrontendEndpoint.tsp:56](https://github.com/Azure/azure-rest-api-specs/blob/7008c2cc8b5b77327e48462429d2091e4ce22425/specification/frontdoor/resource-manager/Microsoft.Network/FrontDoor/FrontendEndpoint.tsp#L56)), resolved as **not in resolver output**
- **Bicep:** [frontdoor/microsoft.network/2025-10-01](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/frontdoor/microsoft.network/2025-10-01/types.md) · [frontdoor/microsoft.network/2025-11-01](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/frontdoor/microsoft.network/2025-11-01/types.md) · [frontdoor/microsoft.network/2026-04-01](https://github.com/Azure/bicep-types-az/blob/c2045617c38f2c51424e676965f059ecb28ccf3f/generated/frontdoor/microsoft.network/2026-04-01/types.md)
